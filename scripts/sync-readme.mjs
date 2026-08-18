import { createHash, randomUUID } from "node:crypto";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const sourceUrl = "https://raw.githubusercontent.com/skillonomia/skillonomia/v1.0.0/README.md";
const expectedSha256 = "44c02c4942b3444f762a703265aa32a584b1314ab3d5ef60b45f3b0e01719fa5";
const target = path.join(process.cwd(), "content", "README.md");
let temporaryPath;

try {
  const response = await fetch(sourceUrl, { redirect: "error" });
  if (!response.ok) throw new Error(`README download failed with HTTP ${response.status}`);
  const content = Buffer.from(await response.arrayBuffer());
  const actualSha256 = createHash("sha256").update(content).digest("hex");
  if (actualSha256 !== expectedSha256) {
    throw new Error(`README checksum mismatch: expected ${expectedSha256}, got ${actualSha256}`);
  }

  await mkdir(path.dirname(target), { recursive: true });
  temporaryPath = path.join(path.dirname(target), `.README.${randomUUID()}.tmp`);
  await writeFile(temporaryPath, content, { flag: "wx" });
  await rename(temporaryPath, target);
  temporaryPath = undefined;
  console.log("content/README.md updated from verified v1.0.0 source");
} catch (error) {
  if (temporaryPath) await rm(temporaryPath, { force: true });
  console.error(error instanceof Error ? error.message : "README synchronization failed");
  process.exitCode = 1;
}
