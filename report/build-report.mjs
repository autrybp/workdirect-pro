// Builds report/WorkDirect-Phase1-Report.pdf from report.html using Microsoft Edge.
//
// Usage (from the project folder):
//   node report/build-report.mjs <site-url> <github-url>
// Example:
//   node report/build-report.mjs https://workdirect.byautry.com https://github.com/you/workdirect

import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const [siteUrl = "https://workdirect.byautry.com", githubUrl = "https://github.com/YOUR-USERNAME/workdirect"] = process.argv.slice(2);

const html = readFileSync(join(here, "report.html"), "utf8")
  .replaceAll("{{SITE_URL}}", siteUrl)
  .replaceAll("{{GITHUB_URL}}", githubUrl);

const tmp = join(here, "_render.html");
writeFileSync(tmp, html);

const edge = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].find(existsSync);
if (!edge) throw new Error("Microsoft Edge not found. Open report.html in a browser and print it to PDF instead.");

const out = join(here, "WorkDirect-Phase1-Report.pdf");
execFileSync(edge, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${out}`,
  pathToFileURL(tmp).href,
]);
rmSync(tmp);
console.log(`Report written to ${out}\n  site:   ${siteUrl}\n  github: ${githubUrl}`);
