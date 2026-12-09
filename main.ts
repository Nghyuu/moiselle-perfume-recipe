import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe =
  "100ml alcohol, drops: bergamot 12, orange 8, mandarin 6, orange blossom 10, " +
  "Turkish rose 12, jasmine 10, ylang-ylang 6, mimosa 4, patchouli 8, white musk 8, " +
  "vanilla 10, vetiver 4, tonka 4, opoponax 2. Macerate 4wk cool/dark, shake, filter. " +
  "Patch-test; flammable, no flame.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
chmodSync(outPath, 0o644);
