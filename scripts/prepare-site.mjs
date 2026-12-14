// Copie les ressources de l'entreprise choisie (logo, icônes, images, image de partage)
// vers public/ et src/app/. Lancé automatiquement avant `dev` et `build`.
import { cpSync, rmSync, mkdirSync, existsSync } from "node:fs";

export function prepare(key = process.env.NEXT_PUBLIC_SITE || "nd-energy") {
  const dir = `content/${key}/assets`;
  if (!existsSync(dir)) throw new Error(`Dossier introuvable : ${dir}`);
  mkdirSync("public", { recursive: true });
  rmSync("public/images", { recursive: true, force: true });
  rmSync("public/logo-wide.png", { force: true });
  for (const f of ["logo.png", "og-image.jpg", "logo-wide.png"]) if (existsSync(`${dir}/${f}`)) cpSync(`${dir}/${f}`, `public/${f}`);
  if (existsSync(`${dir}/images`)) cpSync(`${dir}/images`, "public/images", { recursive: true });
  for (const f of ["icon.png", "apple-icon.png"]) cpSync(`${dir}/${f}`, `src/app/${f}`);
  console.log(`Ressources prêtes pour « ${key} »`);
}

if (import.meta.url === `file://${process.argv[1]}`) prepare();
