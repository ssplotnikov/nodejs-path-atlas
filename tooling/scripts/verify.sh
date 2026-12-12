#!/usr/bin/env bash
# tooling/scripts/verify.sh — one command that CI and you run before a PR.
# TODO(you, stage 1): fill in the steps. Keep it identical to .github/workflows/ci.yml.
set -euo pipefail

echo "1/5 lint"
echo "2/5 typecheck"
echo "3/5 unit tests"
echo "4/5 architecture rules"
echo "5/5 integration tests (docker required)"

echo "TODO(you): implement the commands, then make CI call this same script."
