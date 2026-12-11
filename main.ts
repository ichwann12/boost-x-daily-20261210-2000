// Boost-X daily entry: copies POSTS.json from this repository into the
// output directory the harness provides. Standard library only, no network,
// no wall clock, deterministic: the same input always yields the same bytes.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "POSTS.json");

function resolveOutputDir(): string {
  for (const name of ["MAKEFUN_OUTPUT_DIR", "MAKEFUN_BOT_DIR"]) {
    const value = process.env[name];
    if (value !== undefined && value !== "") return value;
  }
  return "/output";
}

const outputDir = resolveOutputDir();

const payload = readFileSync(sourcePath);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), payload);
