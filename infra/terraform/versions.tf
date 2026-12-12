terraform {
  required_version = ">= 1.9.0"
  required_providers {
    # TODO(you, stage 7): pick a provider and pin the version.
    # aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
  # Remote state is mandatory for anything shared: local state = one laptop = one disaster.
  # backend "s3" {
  #   bucket         = "atlas-tfstate"
  #   key            = "env/staging/terraform.tfstate"
  #   region         = "eu-central-1"
  #   dynamodb_table = "atlas-tflock"
  #   encrypt        = true
  # }
}
