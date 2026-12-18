// Copies the static site files into dist/ for Vercel.
import fs from "node:fs";

fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist/assets", { recursive: true });
for (const file of ["index.html", "styles.css", "content.js", "resume.pdf"]) {
  fs.copyFileSync(file, `dist/${file}`);
}
for (const file of fs.readdirSync("assets")) {
  fs.copyFileSync(`assets/${file}`, `dist/assets/${file}`);
}
