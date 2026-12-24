## 0.7.0 (2026-12-24)

### 🚀 Features

- ⚠️  **iac-core:** make @infisical/sdk an optional peer ([#95](https://github.com/AdaptiveWorX/iac-core/pull/95))

### ⚠️  Breaking Changes

- **iac-core:** make @infisical/sdk an optional peer  ([#95](https://github.com/AdaptiveWorX/iac-core/pull/95))
  a project that reads secrets from Infisical must add @infisical/sdk
  (^5.0.2) to its own dependencies, including when it does so through iac-aws's
  AwsAccountRegistry. Without it, every SecretManager read throws while
  INFISICAL_CLIENT_ID and INFISICAL_CLIENT_SECRET are set. No public function signature
  changes: the SDK now loads asynchronously, but the SecretManager constructor is still
  synchronous and its read methods already returned promises.

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.6.0 (2026-10-29)

### 🚀 Features

- ⚠️  **iac-core:** only the account grammar parses ([e5fa92e](https://github.com/AdaptiveWorX/iac-core/commit/e5fa92e))

### ⚠️  Breaking Changes

- **iac-core:** only the account grammar parses  ([e5fa92e](https://github.com/AdaptiveWorX/iac-core/commit/e5fa92e))
  a legacy project or stack name is refused by parseStackIdentity,
  detectStackContext and the name schemas. detectStackContext no longer takes nameAliases.
  Removed exports: DetectStackContextOptions, NameAliasMap, validateNameAliases,
  canonicalStackName, parseProjectName, parseStackName, isValidStackName, generateStackName,
  buildStackReference, STACK_TARGET_ENVIRONMENTS. STACK_NAME_MAX_SEGMENTS is 4 (was 5).

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.5.1 (2026-10-25)

### 🚀 Features

- **iac-core:** stack and project names read both grammars through one map ([5462acf](https://github.com/AdaptiveWorX/iac-core/commit/5462acf))

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.5.0 (2026-10-03)

### 🚀 Features

- ⚠️  **iac-core:** a provider segment (aws, gcp, azure, cloudflare, github, infisical), a glb region, account references, one stack grammar ([#56](https://github.com/AdaptiveWorX/iac-core/pull/56))

### ⚠️  Breaking Changes

- **iac-core:** a provider segment (aws, gcp, azure, cloudflare, github, infisical), a glb region, account references, one stack grammar  ([#56](https://github.com/AdaptiveWorX/iac-core/pull/56))
  validation tightens where a name could never round-trip.
  StackPurposeSchema no longer accepts hyphens (a hyphenated purpose parses as
  purpose + concern); ProjectNameSchema requires a known provider segment;
  StackContextSchema's region and parsed types widen from AwsRegion to
  StackRegion (AWS codes, glb, other providers' codes), and its inferred
  provider/cloud fields are optional. Every name iac-worx deploys validates
  unchanged.

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-schemas to 0.1.6

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.4.0 (2026-10-03)

### 🚀 Features

- ⚠️  **iac-core:** zod 4 -- the zod peer is ^4.0.0 and the exported schemas are zod 4 types ([4c4566c](https://github.com/AdaptiveWorX/iac-core/commit/4c4566c))

### 🩹 Fixes

- **iac-core:** SecretManager never logs secret values ([e2a4a21](https://github.com/AdaptiveWorX/iac-core/commit/e2a4a21))

### ⚠️  Breaking Changes

- **iac-core:** zod 4 -- the zod peer is ^4.0.0 and the exported schemas are zod 4 types  ([4c4566c](https://github.com/AdaptiveWorX/iac-core/commit/4c4566c))
  iac-core requires zod 4. The exported *Schema constants are
  zod 4 types (z.ZodEnum<{...}> where zod 3 had z.ZodEnum<[...]>), and the
  messages zod itself writes changed (e.g. "Required" is now "Invalid input:
  expected string, received undefined"); the custom messages these schemas
  declare are unchanged.

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-schemas to 0.1.5

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.3.2 (2026-06-08)

### 🩹 Fixes

- **iac-core:** resolve all open Dependabot alerts ([#40](https://github.com/AdaptiveWorX/iac-core/pull/40), [#39](https://github.com/AdaptiveWorX/iac-core/issues/39))

### ❤️ Thank You

- Claude Opus 4.8 (1M context)
- Lloyd Mangnall @lloydmangnall

## 0.3.1 (2026-05-11)

### 🚀 Features

- **iac-aws:** drop IAC_ prefix from AWS_* env vars + parser function ([fc60693](https://github.com/AdaptiveWorX/iac-core/commit/fc60693))

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-schemas to 0.1.4

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Lloyd Mangnall @lloydmangnall

## 0.3.0 (2026-05-06)

### 🚀 Features

- ⚠️  **iac-core:** require PULUMI_ORG in detectStackContext ([#26](https://github.com/AdaptiveWorX/iac-core/issues/26))

### ⚠️  Breaking Changes

- **iac-core:** require PULUMI_ORG in detectStackContext  ([#26](https://github.com/AdaptiveWorX/iac-core/issues/26))
  `detectStackContext()` no longer defaults to
  "adaptiveworx" when PULUMI_ORG is unset — it throws. Consumers must
  export PULUMI_ORG (CI: workflow/job env; locally: shell or .env).

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.2.1 (2026-05-01)

### 🩹 Fixes

- **iac-core:** add default condition to exports for CJS resolution ([1e19af6](https://github.com/AdaptiveWorX/iac-core/commit/1e19af6))
- **iac-core:** make detectStackContext org env-overridable + tighten pr-title workflow ([#24](https://github.com/AdaptiveWorX/iac-core/pull/24), [#23](https://github.com/AdaptiveWorX/iac-core/issues/23))

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-schemas to 0.1.3

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Lloyd Mangnall @lloydmangnall

## 0.2.0 (2026-05-01)

This was a version bump only for @adaptiveworx/iac-core to align it with other projects, there were no code changes.

## 0.1.2 (2026-04-29)

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-schemas to 0.1.2

## 0.1.1 (2026-04-29)

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-schemas to 0.1.1

# Changelog

All notable changes to `@adaptiveworx/iac-core` are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
this project adheres to [Semantic Versioning](https://semver.org/) once it
reaches `1.0.0`. Until then, breaking changes may land in any `0.x` minor.

## 0.1.0 (unreleased)

Initial publish from the `iac-core` monorepo. First public version on
npm.

### Surface

- **Cross-cloud primitives.** Cloud-agnostic only — AWS-Org-shaped
  pieces live in `@adaptiveworx/iac-aws`, Azure pieces in
  `@adaptiveworx/iac-azure`.
- **`OrganizationConfig`** + adapter helpers (`loadOrganizationOptionsFromEnv`,
  `loadAdaptiveOrganizationDefaults`). Pure consumer of `OrganizationOptions`;
  reads from `process.env` are isolated to the adapters.
- **`SecretManager`** (Infisical Universal Auth + env-var fallback).
- **Region utilities** sourced from `@adaptiveworx/iac-schemas`.
- **CIDR allocation** — deterministic address-space carving.
- **Stack utilities** — context detection, naming, README generation.
- **Validation** — agent guardrails, configuration patterns, Zod helpers.
- **Schemas re-export** — `SCHEMA_BASE_URL`, `SCHEMA_NAMESPACE`,
  `SCHEMA_VERSION`, plus the canonical core Zod schemas.

### Subpath imports

Tree-shaking-sensitive consumers can import directly from
`@adaptiveworx/iac-core/utils/*`, `/config/*`, `/schemas/*`, `/types/*`,
`/validation/*`.

### Peer dependencies

- `@pulumi/pulumi` (>= 3.0)
- `zod` (^3.22 || ^4)

### Notes

The package was developed inside the private `iac-worx` workspace prior
to this publish. Iterative pre-release internal versions (0.1.x, 0.2.x
inside iac-worx's monorepo) shipped no artifacts to npm; they are not
available as installable versions.
