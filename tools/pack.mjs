// Packages the desktop app for one platform with Electron Packager.
//   node tools/pack.mjs <platform> <arch> <outDir> [demo]
// With "demo", it builds the free edition (the Stillwood and the Amber Downs, up to level 10) as "Wayhallow Free".
import { packager } from "@electron/packager";
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const [platform, arch, out = "dist", variant] = process.argv.slice(2),
  demo = variant === "demo",
  title = demo ? "Wayhallow Free" : "Wayhallow";
const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const stage = join(out, `stage-${platform}-${arch}`);
rmSync(stage, { recursive: true, force: true });
mkdirSync(stage, { recursive: true });
for (const p of ["desktop", "public", "server", "package.json", "README.md", "CHANGELOG.md"]) cpSync(p, join(stage, p), { recursive: true });
if (demo) writeFileSync(join(stage, "demo.json"), JSON.stringify({ demo: true }) + "\n");
const [path] = await packager({
  dir: stage,
  out,
  name: title,
  executableName: platform === "linux" ? (demo ? "wayhallow-free" : "wayhallow") : demo ? "Wayhallow Free" : "Wayhallow",
  platform,
  arch,
  electronVersion: "45.0.0",
  appVersion: version,
  appBundleId: demo ? "com.wayhallow.free" : "com.wayhallow.game",
  appCopyright: "Wayhallow",
  asar: false,
  overwrite: true,
  prune: false,
  win32metadata: { CompanyName: "Wayhallow", ProductName: title, FileDescription: title },
});
rmSync(stage, { recursive: true, force: true });
console.log(path);
