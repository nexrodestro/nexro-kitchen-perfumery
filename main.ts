import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Inspired-by recipe from public notes only (blackcurrant/pear;
// iris/jasmine/orange blossom; praline/vanilla/patchouli/tonka):
// 10.0 g concentrate in 40.0 g perfumer's alcohol = 50.0 g at 20%.
const entry: string = [
  "Kitchen Perfumery: Inspired-by La Vie Est Belle (public notes only, 50 g bottle)",
  "Weigh into a clean glass jar: base — praline 2.2 g, vanilla 1.6 g, tonka bean 1.0 g, patchouli 0.8 g; heart — iris 1.2 g, jasmine 1.0 g, orange blossom 0.8 g; top — pear 0.8 g, blackcurrant 0.6 g. Concentrate totals 10.0 g. Add 40.0 g perfumer's alcohol (20% strength, 50.0 g total).",
  "1) Add base, then heart, then top oils to the alcohol; swirl gently until clear. 2) Seal, label with the date, and macerate 2-4 weeks in a dark cupboard, shaking once daily the first week. 3) Decant into a spray bottle; rest 48 hours before wearing.",
  "Safety: patch-test a drop inside your elbow and wait 24 hours; stop use if irritation occurs. Keep away from flame.",
].join("\n");

function outputPath(): string {
  const direct: string | undefined = process.env.MAKEFUN_OUTPUT;
  if (direct) return direct;
  const dir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const target: string = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entry, "utf8");
