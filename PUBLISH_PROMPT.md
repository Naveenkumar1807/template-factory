(Use this manually in a normal Antigravity conversation, only for a template I have reviewed and approved. Replace <slug> and <product_id>.)

I have reviewed and approved the template `<slug>` (product id `<product_id>`). Prepare it for sale as a Gumroad DRAFT only.

1. Run `node scripts/set-status.mjs <product_id> APPROVED`, then `PUBLISHING`.
2. Check that `dist/<slug>-v1.0.0.zip` and `templates/<slug>/preview/cover.png` exist, and that the ZIP contains no `node_modules`, `.next` or `.env` files (`unzip -l`).
3. Run `gumroad products create --help` and confirm the flags for name, price, description, file and cover image.
4. Create the draft with `bash scripts/publish-gumroad.sh <slug> 1.0.0 <price>` (and add the description from `templates/<slug>/documentation/gumroad-description.md` using the correct CLI flag or update command).
5. Show me the draft's ID/URL. Do NOT make the product public. I will test the download and publish it myself.
6. Run `node scripts/set-status.mjs <product_id> READY_FOR_REVIEW gumroad_url=<url>` (it stays in review until I publish), and push the branch `daily/<date>-<slug>` to GitHub only if I confirm.
