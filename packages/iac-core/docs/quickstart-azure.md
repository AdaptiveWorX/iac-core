# Quick start — Azure with `@adaptiveworx/iac-core`

`@adaptiveworx/iac-core` is **AWS-shaped at the framework level** — `OrganizationConfig` knows about AWS organizations, master accounts, security accounts, etc. There's no equivalent abstraction for Azure Management Groups today (that's planned for a future release as a sibling type).

For Azure deployments, the package is still useful as a **secrets + region resolution + Pulumi stack-context** library. You skip the AWS-specific surface and configure Azure-shaped values where it matters.

## Prerequisites

- Node 22+
- Pulumi CLI 3.150+
- `@pulumi/azure-native` installed in your project

```bash
pnpm add @adaptiveworx/iac-core @adaptiveworx/iac-schemas zod
pnpm add @infisical/sdk   # only if you read secrets from Infisical
pnpm add @pulumi/pulumi @pulumi/azure-native
```

## 1. Construct your `OrganizationConfig`

`OrganizationConfig` is cloud-agnostic — it carries org identity, environments, stack naming, and network strategy. The class doesn't model Azure Management Groups today; apply Azure-shaped values (regions, subscription IDs) directly to your Pulumi resources for now.

```ts
// libs/orgConfig.ts
import { OrganizationConfig } from "@adaptiveworx/iac-core";

export const orgConfig = new OrganizationConfig({
  orgName: "Acme Health",
  tenant: "care",
  orgDomain: "acme.example",
});

// Azure-specific values — keep alongside in your own constants:
export const azurePrimaryRegions = ["eastus2"];
export const azureDrRegions = ["westus3"];
```

If you don't need a typed organization config at all, skip this — the rest of the package works fine without it.

## 2. Detect the stack context

```ts
import { detectStackContext } from "@adaptiveworx/iac-core";

const ctx = detectStackContext();
// For an Azure stack: { provider: "azure", environment: "prd", region: "eastus2", purpose: "data", ... }
```

`StackContext` is multi-provider-aware (`provider: Provider`); the parsing/validation utilities all work for Azure too.

## 3. Read secrets via Infisical (or env-var fallback)

```ts
import { SecretManager } from "@adaptiveworx/iac-core";

const sm = new SecretManager({ environment: ctx.environment });

const dbPassword = await sm.getSecret("DB_PASSWORD");
const tenantId = await sm.getSecret("AZURE_TENANT_ID");
const clientId = await sm.getSecret("AZURE_CLIENT_ID");
```

CI auth: set `INFISICAL_CLIENT_ID` + `INFISICAL_CLIENT_SECRET` (Universal Auth). Local dev: drop `.env.dev` / `.env.prd` files at the project root.

## 4. Resolve Azure region aliases

```ts
import { resolveRegion } from "@adaptiveworx/iac-core";

resolveRegion("azure", "eus2");    // "eastus2"
resolveRegion("azure", "wus3");    // "westus3"
resolveRegion("azure", "eastus2"); // "eastus2"
```

Region aliases come from [`@adaptiveworx/iac-schemas`](https://github.com/AdaptiveWorX/iac-worx/tree/main/libs/iac/schemas) — if you need a region that isn't in the alias map, file an issue.

## 5. Wire the Azure provider

```ts
import * as azure from "@pulumi/azure-native";

const region = resolveRegion("azure", ctx.region);

const rg = new azure.resources.ResourceGroup("rg-acme-prd-data-eus2", {
  resourceGroupName: orgConfig.formatStackName(
    orgConfig.orgName.toLowerCase(), "azure", "data", ctx.environment, region
  ),
  location: region,
});
```

`OrganizationConfig.formatStackName` works for any cloud — just pass `"azure"` as the cloud component.

## 6. CIDR allocation for Azure VNets

`getVpcCidr` is technically AWS-named but the math is cloud-agnostic. The CIDR base + region-offset table in [`@adaptiveworx/iac-schemas`](https://github.com/AdaptiveWorX/iac-worx/blob/main/libs/iac/schemas/config/regions.json) currently has AWS-specific offsets. For Azure, supply your own CIDR strategy:

```ts
import { calculateVpcCidr } from "@adaptiveworx/iac-core";

// Pure CIDR math — give it a base + offset, get a /16
const cidr = calculateVpcCidr("10.96.0.0/11", 0);  // "10.96.0.0/16" — eastus2
const drCidr = calculateVpcCidr("10.96.0.0/11", 1); // "10.97.0.0/16" — westus3

const vnet = new azure.network.VirtualNetwork("vnet-acme-prd-data-eus2", {
  resourceGroupName: rg.name,
  addressSpace: { addressPrefixes: [cidr] },
});
```

If you want region-aware automatic offsetting (like the AWS version), maintain a small map in your own code:

```ts
const azureCidrOffsets: Record<string, number> = {
  eastus2: 0,
  westus3: 1,
  centralus: 2,
};
const cidr = calculateVpcCidr(cidrBase, azureCidrOffsets[region] ?? 0);
```

## What's NOT covered today

- **`AWSAccountRegistry`** — AWS-only. No Azure equivalent yet (no `AzureSubscriptionRegistry`).
- **Azure organization model** — there's no `AzureTenantConfig` sibling type yet (analogous to `AwsOrganizationConfig` in [`@adaptiveworx/iac-aws`](https://github.com/AdaptiveWorX/iac-core/tree/main/packages/iac-aws)). Carry Azure-shaped values in your own consts for now; the type will land once Azure deployments stabilize a stable shape.
- **`@adaptiveworx/iac-policies` AWS baseline** — `awsSecurityBaselinePolicy()` only checks `aws:*` resources. Other primitives (`requireTagsPolicy`, `regionalCompliancePolicy`, `deploymentProtectionPolicy`) are cross-cloud and apply equally to Azure resources.

## When to NOT use this package

If your project is Azure-only and never touches AWS, the AWS-specific surface (`AWSAccountRegistry`, AWS-shaped `OrganizationConfig`, the AWS-only policy pack) is dead code. The remaining pieces — `SecretManager`, `resolveRegion`, `calculateVpcCidr`, `detectStackContext`, the Zod schemas — are useful but small enough to inline if you'd rather not pull in the dependency.

For an Azure-only consumer that anticipates an AWS workload later, the package is worth keeping in place.
