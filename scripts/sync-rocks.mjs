// Bundles the rock-database repository into src/data/rocks.json.
// Usage: node scripts/sync-rocks.mjs [path-to-rock-database]
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const source = resolve(process.argv[2] ?? "../rock-database");
const root = join(source, "data", "rocks");

const rocks = [];
for (const cls of readdirSync(root)) {
  const dir = join(root, cls);
  if (!statSync(dir).isDirectory()) continue;
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    rocks.push(JSON.parse(readFileSync(join(dir, file), "utf8")));
  }
}

if (rocks.length === 0) {
  throw new Error(`No rock records found in ${root}`);
}

rocks.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(
  new URL("../src/data/rocks.json", import.meta.url),
  JSON.stringify(rocks) + "\n",
);
console.log(`Bundled ${rocks.length} rocks from ${root}`);
