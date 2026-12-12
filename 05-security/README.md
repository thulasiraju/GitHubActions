# Security topics
- Least-privilege `permissions:` for GITHUB_TOKEN
- Pin actions to full commit SHA; Dependabot for actions
- Script injection: never put `${{ github.event.* }}` directly in `run:`; use env vars
- `pull_request_target` risks; secrets not passed to fork PRs
- OIDC to cloud providers instead of long-lived secrets
- Secret masking, CODEOWNERS for workflows, artifact attestations
