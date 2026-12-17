// Build a clean marketplace in a new directory. Keep upstream versions on main.
import { deepStrictEqual, equal, match } from "node:assert/strict";
import {
  cpSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const [output, run] = process.argv.slice(2);
match(
  run,
  /^[1-9]\d*$/,
  "Usage: node scripts/build-plugin.mjs <new-directory> <run-number>",
);

const manifest = ".claude-plugin/plugin.json";
const marketplace = ".claude-plugin/marketplace.json";
const plugin = JSON.parse(readFileSync(manifest, "utf8"));
const catalog = JSON.parse(readFileSync(marketplace, "utf8"));
equal(catalog.name, "nulfrog");
equal(plugin.name, "nulfrog-skills");
deepStrictEqual(
  catalog.plugins.map(({ name, source }) => ({ name, source })),
  [{ name: plugin.name, source: "./" }],
);

const promoted = ["engineering", "productivity"].flatMap((bucket) =>
  readdirSync(`skills/${bucket}`, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => `./skills/${bucket}/${entry.name}`),
);
deepStrictEqual(
  [...plugin.skills].sort(),
  promoted.sort(),
  "Plugin manifest must list every promoted skill exactly once and no others",
);

mkdirSync(output);
const copy = (path) => cpSync(path, join(output, path), { recursive: true });
copy("LICENSE");
copy("README.md");
copy(marketplace);
for (const path of promoted) {
  equal(statSync(join(path, "SKILL.md")).isFile(), true);
  copy(path);
}
plugin.version += `-nulfrog.${run}`;
writeFileSync(join(output, manifest), JSON.stringify(plugin, null, 2) + "\n");
console.log(
  `Built ${plugin.name} ${plugin.version} with ${promoted.length} skills`,
);
