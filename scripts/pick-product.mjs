// Picks one random product with status IDEA, assigns a random style,
// marks it GENERATING, writes templates/<slug>/brief.json and prints the brief as JSON.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "backlog.json");
const data = JSON.parse(fs.readFileSync(file, "utf8"));

const slugify = (s) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const ideas = data.products.filter((p) => p.status === "IDEA");
if (ideas.length === 0) {
  console.log(JSON.stringify({ empty: true, message: "No IDEA products left in backlog.json" }));
  process.exit(0);
}
if (ideas.length < 5) console.error(`WARNING: only ${ideas.length} IDEA products left. Add more to backlog.json.`);

const pick = ideas[Math.floor(Math.random() * ideas.length)];
if (!pick.style) pick.style = data.styles[Math.floor(Math.random() * data.styles.length)];
pick.slug = `${slugify(pick.name)}-${slugify(pick.style)}`;
pick.status = "GENERATING";
pick.date_generated = new Date().toISOString().slice(0, 10);

const dir = path.join(root, "templates", pick.slug);
for (const sub of ["source-code", "preview", "documentation"]) fs.mkdirSync(path.join(dir, sub), { recursive: true });

const brief = {
  product_id: pick.id,
  product_name: pick.name,
  category: pick.category,
  technology: "Next.js + TypeScript + Tailwind CSS",
  design_style: pick.style,
  target_market: "India",
  features: pick.features.split(",").map((s) => s.trim()),
  always_include: [
    "Dark and light mode",
    "WhatsApp button",
    "Single config file (site.config.ts) for all text, images, colours and contact details",
    "Google Maps embed",
    "SEO tags, fast loading, mobile-first layout",
  ],
  slug: pick.slug,
};
fs.writeFileSync(path.join(dir, "brief.json"), JSON.stringify(brief, null, 2));
fs.writeFileSync(file, JSON.stringify(data, null, 2));
console.log(JSON.stringify(brief, null, 2));
