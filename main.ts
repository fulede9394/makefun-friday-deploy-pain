// One line, real pain: deploying on a Friday.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const deploy = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 140,
  line:
    "Deployed at 4:58 p.m. Friday; the rollback plan is my weekend, and it's already failing in production.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("line must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("line must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`line exceeds ${cap} characters`);
  return trimmed;
}

// Monday will have questions; Friday has already left the building.
async function ship(): Promise<void> {
  const text = validate(deploy.line, deploy.cap);
  await mkdir(deploy.outDir, { recursive: true });
  await writeFile(join(deploy.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await ship();
