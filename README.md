# template-factory

Daily random website-template generator, run by an Antigravity scheduled automation.

## Folder layout
- `backlog.json` : product list, styles and status of each product
- `rules.md`, `master-prompt.md` : what the agent must follow
- `AUTOMATION_PROMPT.md` : paste into the Antigravity automation (daily)
- `PUBLISH_PROMPT.md` : use manually to create a Gumroad draft for an approved product
- `scripts/` : pick-product, set-status, check, package, publish-gumroad
- `templates/<slug>/` : each generated template (source-code, preview, documentation, brief.json, metadata.json ...)
- `dist/` : ZIP files (not committed to Git)
- `logs/` : one log file per daily run

## One-time setup (Mac terminal, inside this folder)
```
git init
git add . && git commit -m "Initial template-factory setup"
node -v          # needs Node.js 18+; install from nodejs.org if missing
brew install antiwork/cli/gumroad   # Gumroad CLI (needed only for publishing)
gumroad auth login
```
Optional: create a PRIVATE GitHub repo and connect it (`git remote add origin <url>`).

## Test by hand first
```
node scripts/pick-product.mjs      # picks a product, creates templates/<slug>/
```
Then run the automation prompt manually in a normal Antigravity conversation once, review the result, and only then enable the schedule.

## Status flow
IDEA -> GENERATING -> READY_FOR_REVIEW -> APPROVED -> PUBLISHING -> PUBLISHED (or FAILED)
Reset a failed product: `node scripts/set-status.mjs P001 IDEA`
