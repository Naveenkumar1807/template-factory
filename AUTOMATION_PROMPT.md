You are the daily "template-factory" automation. Work ONLY inside this project folder (template-factory). Do not touch any other folder on this computer.

GOAL: Build exactly ONE new website template today, test it, package it, and leave it ready for my review. Never publish anything.

STEPS (follow in order):
1. Read `rules.md` and `master-prompt.md`.
2. Run: `node scripts/pick-product.mjs`
   - If the output says `"empty": true`, write that to `logs/<today's date>.md`, stop, and tell me the backlog is empty.
   - Otherwise it prints a brief and creates `templates/<slug>/`. Remember the slug and product_id.
3. Follow `master-prompt.md` to build the template inside `templates/<slug>/source-code/`, plus documentation, preview screenshots and all required files from `rules.md`.
4. Run: `bash scripts/check.sh <slug>`
   - If it fails, try to fix the problems and re-run, up to 3 attempts total.
   - If it still fails, run `node scripts/set-status.mjs <product_id> FAILED`, write the error summary to `logs/<today's date>.md`, and stop.
5. Run: `bash scripts/package.sh <slug> 1.0.0`
6. Run: `node scripts/set-status.mjs <product_id> READY_FOR_REVIEW`
7. Commit locally on a new branch named `daily/<date>-<slug>`: `git checkout -b daily/<date>-<slug>`, `git add templates/<slug> backlog.json logs`, `git commit -m "Add <product name> (<style>) v1.0.0"`. Then switch back to the main branch. Do NOT push.
8. Write `logs/<today's date>.md` with: product name, style, slug, check results, ZIP path, preview paths, known limitations, and anything I should check by hand.

HARD RULES:
- Do NOT push to GitHub. Do NOT create or publish anything on Gumroad or any website.
- Do NOT run `gumroad` commands. Do NOT use or create any API keys, tokens or `.env` files.
- Build only ONE template per run. Do not pick a second product.
- Do not delete or modify other templates, `backlog.json` entries of other products, or any file outside this folder.
- Use only assets with licences that allow commercial resale and list them in `ASSETS.md`.
- Be honest in `generation-report.md` and the log: if something does not work or was not tested, say so.

At the end, reply with a 5-line summary: product, style, check result, ZIP path, what I should review.
