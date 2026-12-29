import { mkdir, readFile, rm, writeFile, copyFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pages } from "../packages/content/pages.mjs";
import { renderLayout } from "../packages/templates/layout.mjs";

const root = process.cwd();
const dist = join(root, "dist");

function extractTag(html, tag) {
  const pattern = new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = html.match(pattern);
  if (!match) {
    return { attributes: "", inner: "", full: "" };
  }
  return {
    attributes: match[1],
    inner: match[2],
    full: match[0],
  };
}

function removeTag(html, tag) {
  const pattern = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, "i");
  return html.replace(pattern, "");
}

function extractHead(html) {
  return extractTag(html, "head").inner;
}

function extractBody(html) {
  return extractTag(html, "body").inner;
}

function extractHtmlAttributes(html) {
  const match = html.match(/<html\b([^>]*)>/i);
  return match ? match[1] : "";
}

function extractBodyAttributes(html) {
  const match = html.match(/<body\b([^>]*)>/i);
  return match ? match[1] : "";
}

function extractScripts(body) {
  const scripts = [...body.matchAll(/<script\b[\s\S]*?<\/script>/gi)];
  return scripts.map((match) => match[0]).join("\n");
}

function extractPage(html) {
  const body = extractBody(html);
  const main = extractTag(body, "main");
  const sourceHeader = extractTag(main.inner, "header").full;
  const sourceFooter = extractTag(main.inner, "footer").full;
  const content = removeTag(removeTag(main.inner, "header"), "footer").trim();

  return {
    htmlAttributes: extractHtmlAttributes(html),
    bodyAttributes: extractBodyAttributes(html),
    head: extractHead(html),
    mainAttributes: main.attributes,
    content,
    scripts: extractScripts(body),
    sourceHeader,
    sourceFooter,
  };
}

async function copyStaticAssets() {
  const assets = [
    "app.js",
    "age.js",
    "chlab.css",
    "lotto.js",
    "main.js",
    "script.js",
    "saju.js",
    "style.css",
    "utility.js",
    "news.js",
    "ads.txt",
    "robots.txt",
    "sitemap.xml",
  ];

  await Promise.all(
    assets.map((asset) => copyFile(join(root, asset), join(dist, asset))),
  );
}

async function build() {
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });

  for (const page of pages) {
    const source = await readFile(join(root, page.source), "utf8");
    const extracted = extractPage(source);
    const output = renderLayout({
      ...extracted,
      headerVariant: page.header,
      footerVariant: page.footer,
    });
    const outputPath = join(dist, page.output);
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, output);
  }

  await copyStaticAssets();
  console.log(`Built ${pages.length} HTML pages in dist/`);
}

await build();
