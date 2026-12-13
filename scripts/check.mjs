import { access, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pages } from "../packages/content/pages.mjs";

const root = process.cwd();
const dist = join(root, "dist");

function countMatches(html, pattern) {
  return [...html.matchAll(pattern)].length;
}

function cleanRoutePath(pathname) {
  if (pathname === "/" || pathname === "") return "index.html";
  const clean = pathname.replace(/^\/+/, "").replace(/\/+$/, "");
  if (clean === "404") return "404.html";
  if (clean === "lotto") return "lotto.html";
  if (clean.startsWith("lotto/")) return `${clean}.html`;
  return `${clean}.html`;
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function checkPage(page) {
  const outputPath = join(dist, page.output);
  const html = await readFile(outputPath, "utf8");

  if (countMatches(html, /<main\b/gi) !== 1) {
    throw new Error(`${page.output}: expected one main element`);
  }

  const expectedHeaderCount = 1;
  const expectedFooterCount = page.footer === "none" ? 0 : 1;

  if (countMatches(html, /<header\b/gi) !== expectedHeaderCount) {
    throw new Error(`${page.output}: unexpected header count`);
  }

  if (countMatches(html, /<footer\b/gi) !== expectedFooterCount) {
    throw new Error(`${page.output}: unexpected footer count`);
  }

  for (const match of html.matchAll(/(?:href|src)="([^"#]+)"/gi)) {
    const reference = match[1];
    if (/^(?:https?:|mailto:|tel:)/i.test(reference)) continue;

    let target;
    if (reference.startsWith("/")) {
      target = join(dist, cleanRoutePath(reference));
    } else {
      const relative = reference.split("?")[0];
      target = join(dist, dirname(page.output), relative);
    }

    if (!(await exists(target))) {
      throw new Error(`${page.output}: missing local reference ${reference}`);
    }
  }
}

for (const page of pages) {
  await checkPage(page);
}

console.log(`Checked ${pages.length} generated HTML pages`);
