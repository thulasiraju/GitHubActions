#!/usr/bin/env bash
# Runs act against the Podman machine socket. Usage: ./run-act.sh [act args], e.g. ./run-act.sh workflow_dispatch -W .github/workflows/hello-world.yml
set -euo pipefail
export DOCKER_HOST="unix://$(podman machine inspect --format '{{.ConnectionInfo.PodmanSocket.Path}}')"
exec act "$@"
