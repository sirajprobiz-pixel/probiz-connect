import { access, copyFile, readFile } from "node:fs/promises";
import path from "node:path";

const directory = path.resolve(process.argv[2] || "dist");
const html = await readFile(path.join(directory, "index.html"), "utf8");
const assets = [...html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)].map(match => match[1].split(/[?#]/)[0]);
if (!assets.some(asset => asset.endsWith(".js")) || !assets.some(asset => asset.endsWith(".css"))) {
  throw new Error("Production entry must include bundled JavaScript and styles.");
}
await Promise.all([...new Set(assets)].map(asset => access(path.join(directory, asset.slice(1)))));
// The existing gh-pages deploy script needs a fallback for direct React routes.
await copyFile(path.join(directory, "index.html"), path.join(directory, "404.html"));
console.log(`Production entry assets verified (${new Set(assets).size}); SPA fallback ready.`);
