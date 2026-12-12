# GH-200 Checklist
## 1. Author and maintain workflows (20–25%)
- [ ] Triggers: push, pull_request, schedule, workflow_dispatch, repository_dispatch, workflow_run
- [ ] Filters: branches, paths, tags, types
- [ ] Jobs: needs, if, matrix, services, containers, outputs
- [ ] Contexts & expressions, functions (contains, hashFiles, success, failure)
- [ ] Env vars, GITHUB_ENV / GITHUB_OUTPUT / GITHUB_STEP_SUMMARY, workflow commands
- [ ] Caching, artifacts, concurrency, timeouts, defaults
## 2. Consume workflows (20–25%)
- [ ] Run history, logs, debug logging, re-run failed jobs, cancel
- [ ] Reusable workflows, starter workflows, marketplace actions, versions
- [ ] Badges, environments & approvals, deployments
## 3. Author and maintain actions (15–20%)
- [ ] action.yml metadata, inputs/outputs
- [ ] JavaScript, Docker, composite actions
- [ ] Versioning/tags, publishing to Marketplace, toolkit
## 4. Manage Actions in the enterprise (20–25%)
- [ ] Runners & groups, policies, secrets/variables, templates, OIDC, audit
## 5. Security & optimization
- [ ] permissions, SHA pinning, injection, Dependabot
