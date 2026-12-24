## 0.6.2 (2026-12-24)

### 🩹 Fixes

- **iac-aws:** accept @adaptiveworx/iac-core 0.7 as a peer ([#97](https://github.com/AdaptiveWorX/iac-core/pull/97))

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-core to 0.7.0

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.6.1 (2026-10-29)

### 🩹 Fixes

- **iac-aws:** accept @adaptiveworx/iac-core 0.6 as a peer ([a3bd773](https://github.com/AdaptiveWorX/iac-core/commit/a3bd773))

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-core to 0.6.0

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.6.0 (2026-10-25)

### 🚀 Features

- ⚠️  **iac-aws:** SharedVpc tiers require role; shareViaRam removed ([a0c8972](https://github.com/AdaptiveWorX/iac-core/commit/a0c8972))

### ⚠️  Breaking Changes

- **iac-aws:** SharedVpc tiers require role; shareViaRam removed  ([a0c8972](https://github.com/AdaptiveWorX/iac-core/commit/a0c8972))
  a SubnetTier without role or shareWith, or with shareViaRam, is refused. With
  no sharedAccounts, the default private and data tiers are no longer associated with the main
  share (sharing with no principal shared nothing). Consumers: iac-worx dev-ops-vpc-usw2,
  stg-ops-vpc-use1, stg-ops-vpc-usw2 and prd-ops-vpc-use1 still set shareViaRam. dev-ops-vpc-use1
  already uses role and shareWith (#151).

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-core to 0.5.1

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.5.1 (2026-10-25)

### 🚀 Features

- **iac-aws:** tier aliases and roles for SharedVpc renames ([#75](https://github.com/AdaptiveWorX/iac-core/pull/75))

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.5.0 (2026-10-11)

### 🩹 Fixes

- ⚠️  **iac-aws:** SharedVpc public IPv4 443/80 ingress is opt-in (allowIpv4PublicIngress) ([24decba](https://github.com/AdaptiveWorX/iac-core/commit/24decba))

### ⚠️  Breaking Changes

- **iac-aws:** SharedVpc public IPv4 443/80 ingress is opt-in (allowIpv4PublicIngress)  ([24decba](https://github.com/AdaptiveWorX/iac-core/commit/24decba))
  consumers with a public tier lose the IPv4 443/80 inbound NACL entries
  (rules 100 and 110) on their next preview unless they set allowIpv4PublicIngress: true.
  Set it for any public subnet that takes internet-initiated HTTPS/HTTP (e.g. a public load
  balancer). No other resource changes.

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.4.0 (2026-10-10)

### 🩹 Fixes

- ⚠️  **iac-aws:** mark the SharedVpc IPv6 change as breaking (0.4.0); migration note ([72a22df](https://github.com/AdaptiveWorX/iac-core/commit/72a22df))

### ⚠️  Breaking Changes

- **iac-aws:** mark the SharedVpc IPv6 change as breaking (0.4.0); migration note  ([72a22df](https://github.com/AdaptiveWorX/iac-core/commit/72a22df))
  SharedVpc with enableIpv6: true requires an explicit, unique ipv6Slot
  (0-15) on every custom subnet tier, or construction fails. With the default tiers the
  next preview enables IPv6 on every subnet, NACL, private route and endpoint (in-place
  updates); review it per environment. allowIpv6PublicIngress now defaults to false and
  the public ::/0 route is always present with IPv6.

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.3.4 (2026-10-10)

### 🚀 Features

- **iac-aws:** SharedVpc IPv6 dual-stack on every subnet, NACL, route and endpoint ([#67](https://github.com/AdaptiveWorX/iac-core/pull/67))

### ❤️ Thank You

- Lloyd Mangnall

## 0.3.3 (2026-10-04)

### 🩹 Fixes

- **iac-aws:** SharedVpc's public tier NACL admits all traffic from the VPC CIDR ([#63](https://github.com/AdaptiveWorX/iac-core/pull/63))

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.3.2 (2026-10-03)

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

- Updated @adaptiveworx/iac-core to 0.5.0

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.3.1 (2026-06-15)

This was a version bump only for @adaptiveworx/iac-aws to align it with other projects, there were no code changes.

## 0.3.0 (2026-05-11)

### 🚀 Features

- **iac-aws:** drop IAC_ prefix from AWS_* env vars + parser function ([fc60693](https://github.com/AdaptiveWorX/iac-core/commit/fc60693))

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-core to 0.3.1

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Lloyd Mangnall @lloydmangnall

## 0.2.3 (2026-05-06)

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-core to 0.3.0

## 0.2.2 (2026-05-01)

### 🩹 Fixes

- **iac-aws:** add default condition to exports for CJS resolution ([b465101](https://github.com/AdaptiveWorX/iac-core/commit/b465101))

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-core to 0.2.1

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Lloyd Mangnall @lloydmangnall

## 0.2.1 (2026-05-01)

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-core to 0.2.0

## 0.2.0 (2026-04-29)

### 🚀 Features

- **iac-aws:** add topology subtree (account registry, organization, cidr, regions) ([44a0ade](https://github.com/AdaptiveWorX/iac-core/commit/44a0ade))

### 🧱 Updated Dependencies

- Updated @adaptiveworx/iac-core to 0.1.2

### ❤️ Thank You

- Lloyd Mangnall @lloydmangnall

## 0.1.1 (2026-04-29)

This was a version bump only for @adaptiveworx/iac-aws to align it with other projects, there were no code changes.

# Changelog

All notable changes to `@adaptiveworx/iac-aws` are documented
in this file. Entries are generated by `nx release` from
[Conventional Commits](https://www.conventionalcommits.org).

## 0.1.0 (unreleased)

Initial publish from the `iac-core` monorepo. Contents:

- `SharedVpc` — multi-tier VPC with NAT, flow logs, RAM sharing
- `CrossAccountIAMRoles` — cross-account Pulumi role + foundation access role
- `GitHubActionsOIDC` — OIDC provider + GitHub Actions deploy role
- IAM policy helpers
- AWS-IAM naming helpers (formerly `src/shared/`)

This package supersedes the never-published `@adaptiveworx/iac-components`
working name; nothing was ever shipped under that name.
