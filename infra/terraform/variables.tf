variable "environment" {
  description = "staging | prod"
  type        = string
}

variable "name_prefix" {
  type    = string
  default = "atlas"
}

variable "db_instance_class" {
  description = "sized from the capacity model in docs/08-architect-track.md, not from a guess"
  type        = string
  default     = "db.t4g.small"
}

variable "db_max_connections" {
  type    = number
  default = 200
}

variable "kms_key_id" {
  description = "used for PII crypto-shredding and secret encryption (ADR-0021)"
  type        = string
  default     = ""
}
