# GitHub Actions – GH-200 Study Project

Hands-on learning repo for the GitHub Actions (GH-200) certification.

| Folder | Exam domain |
|---|---|
| `01-author-workflows/` | Author and maintain workflows (triggers, jobs, matrix, expressions, contexts, caching, artifacts) |
| `02-consume-workflows/` | Consume workflows (runs, logs, re-runs, debugging, status badges, reusable workflows, marketplace) |
| `03-author-actions/` | Author and maintain actions (JavaScript, Docker, composite, action.yml, publishing) |
| `04-enterprise-management/` | Manage Actions in the enterprise (runners, policies, secrets/variables, environments, templates, OIDC) |
| `05-security/` | Security (GITHUB_TOKEN permissions, pinning, secrets, OIDC, script injection) |
| `notes/` | Study notes and exam checklist |
| `.github/workflows/` | Live workflows that actually run on GitHub |

## Getting started
1. Create a GitHub repo and push: `gh repo create GitHubActions --private --source . --push`
2. Open the **Actions** tab and run `hello-world` manually.
3. Optional local runs: `brew install act` then `act -l`.

See [notes/exam-checklist.md](notes/exam-checklist.md) for progress tracking.

## Running locally with act + Podman
Docker isn't installed; act talks to the Podman machine. `.actrc` sets the runner image and disables socket mounting (Podman can't bind it). Use the wrapper:
```
podman machine start          # if not running
./run-act.sh -l               # list jobs
./run-act.sh workflow_dispatch -W .github/workflows/hello-world.yml
```
