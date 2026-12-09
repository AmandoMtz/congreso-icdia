import { mkdir, copyFile } from "node:fs/promises";
const pages = ["about", "research-tracks", "call-for-papers", "conference", "contact", "participate"];
for (const page of pages) {
  await mkdir(`dist/${page}`, { recursive: true });
  await copyFile("dist/index.html", `dist/${page}/index.html`);
}
console.log("Static page entries generated:", pages.join(", "));
