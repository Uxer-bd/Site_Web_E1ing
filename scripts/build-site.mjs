// Usage : node scripts/build-site.mjs e1ing   -> dist/e1ing/ (site statique prêt à déposer)
import { spawnSync } from "node:child_process";
import { rmSync, mkdirSync, renameSync } from "node:fs";
import { prepare } from "./prepare-site.mjs";

const key = process.argv[2];
if (!key) { console.error("Indiquez l'entreprise : nd-energy ou e1ing"); process.exit(1); }
process.env.NEXT_PUBLIC_SITE = key;
prepare(key);
const r = spawnSync("npx", ["next", "build"], { stdio: "inherit", env: process.env, shell: process.platform === "win32" });
if (r.status !== 0) process.exit(r.status ?? 1);
mkdirSync("dist", { recursive: true });
rmSync(`dist/${key}`, { recursive: true, force: true });
renameSync("out", `dist/${key}`);
console.log(`\nSite prêt : dist/${key}`);
