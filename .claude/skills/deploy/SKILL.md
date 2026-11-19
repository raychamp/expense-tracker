---
name: deploy
description: Deploy the current branch to staging. Runs the tests (lint until a test script exists), builds the production bundle, then pushes the commit to the `staging` branch on origin.
disable-model-invocation: true
---

Deploy the currently checked-out commit to staging. `$ARGUMENTS`, if given, names a branch to deploy instead of the current one.

Staging is the `staging` branch on `origin` (raychamp/expense-tracker). Deploying means pushing a commit there; any host watching that branch picks it up.

1. **Check the tree.** Run `git status`. If there are uncommitted changes, stop and tell the user: only committed work gets deployed. If `$ARGUMENTS` names a branch, check it out first. Run `git fetch origin` so the comparisons below are current.
2. **Run all tests.** Read the `scripts` in `package.json`.
   - If a `test` script exists, run `npm test`.
   - Always run `npm run lint` too. Until the project has real tests, lint is the only automated check.
   If anything fails, report the output and stop. Don't deploy a failing commit.
3. **Build the production bundle.** Run `npm run build`. If it fails, report the errors and stop. A chunk-size warning is not a failure; mention it but continue.
4. **Push to staging.** Run `git push origin HEAD:staging`.
   - If `origin/staging` doesn't exist yet, this creates it. Say so in the report.
   - If the push is rejected as non-fast-forward (staging has commits this branch doesn't), stop. Show `git log --oneline HEAD..origin/staging` and ask the user whether to overwrite staging with `git push --force-with-lease origin HEAD:staging`. Never force-push without that confirmation.
   - Never push to `main` from this skill.
5. **Report** the branch and short commit SHA deployed, which checks ran (tests, or lint only because no `test` script exists), the build result, and the push result.
