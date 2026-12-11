// Usage: node scripts/set-status.mjs <ID> <STATUS> [key=value ...]
// Example: node scripts/set-status.mjs P001 READY_FOR_REVIEW github_tag=salon-v1.0.0
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const allowed = ["IDEA","GENERATING","VALIDATING","READY_FOR_REVIEW","APPROVED","PUBLISHING","PUBLISHED","FAILED"];
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "backlog.json");
const [id, status, ...extra] = process.argv.slice(2);
if (!id || !allowed.includes(status)) {
  console.error("Usage: node scripts/set-status.mjs <ID> <" + allowed.join("|") + "> [key=value ...]");
  process.exit(1);
}
const data = JSON.parse(fs.readFileSync(file, "utf8"));
const p = data.products.find((x) => x.id === id);
if (!p) { console.error("Unknown product id: " + id); process.exit(1); }
p.status = status;
for (const kv of extra) {
  const i = kv.indexOf("=");
  if (i > 0) p[kv.slice(0, i)] = kv.slice(i + 1);
}
fs.writeFileSync(file, JSON.stringify(data, null, 2));
console.log(`${id} -> ${status}`);
