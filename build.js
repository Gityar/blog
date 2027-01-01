import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const publicDir = path.join(rootDir, "public");
const indexSrc = path.join(rootDir, "index.html");

if (!fs.existsSync(indexSrc)) {
  throw new Error("Missing index.html in repository root.");
}

fs.mkdirSync(publicDir, { recursive: true });
fs.copyFileSync(indexSrc, path.join(publicDir, "index.html"));

for (const dir of ["assets", "images", "css", "js"]) {
  const src = path.join(rootDir, dir);
  if (fs.existsSync(src) && fs.statSync(src).isDirectory()) {
    fs.cpSync(src, path.join(publicDir, dir), { recursive: true });
  }
}

console.log("Build complete: staged public/index.html");
