# infra/terraform/main.tf — skeleton only. Fill in at stage 7, when you have numbers.
#
# What must exist here, in this order:
#   1. network: VPC, private subnets, endpoints/NAT       -> DB must never be public
#   2. postgres: multi-AZ, backups, PITR, params matching the connection-pool math
#   3. cache (redis): private subnet, eviction policy stated out loud
#   4. broker: managed vs self-hosted, decided in ADR-0010
#   5. object storage: audit/log export, lifecycle rules, encryption
#   6. KMS: one key per data class (secrets, PII, backups)
#   7. IAM: one role per workload, no wildcards, no shared admin
#   8. alarms: DB CPU, connections, replica lag, storage, broker depth
#
# Verification you must be able to show:
#   - terraform plan diff is reviewable, with no unexpected "must be replaced"
#   - restore from PITR rehearsed and timed (that duration is your RTO in docs/blueprint.md)

# module "network"  { ... }
# module "postgres" { ... }
# module "redis"    { ... }
# module "broker"   { ... }
