#!/usr/bin/env node
// Render a standalone HTML file to PDF with the Paged.js polyfill in headless Chrome.
//
// Replaces pagedjs-cli, whose last stable release pins an end-of-life puppeteer
// (see issue #95). Paged.js is still needed because docs-print.css uses CSS
// Paged Media features Chrome does not implement natively (string-set running
// headers, counter(pages)).
//
// Usage: node scripts/render-pdf.mjs <input.html> <output.pdf>
// Chrome is taken from PUPPETEER_EXECUTABLE_PATH, falling back to the system
// Chrome stable channel.
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("Usage: node scripts/render-pdf.mjs <input.html> <output.pdf>");
  process.exit(2);
}

const require = createRequire(import.meta.url);
// The package's "exports" map does not expose dist/, so locate it from the
// package entry point (lib/index.cjs).
const polyfill = join(
  dirname(require.resolve("pagedjs")),
  "..",
  "dist",
  "paged.polyfill.js",
);

const executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
const browser = await puppeteer.launch({
  ...(executablePath ? { executablePath } : { channel: "chrome" }),
  args: ["--no-sandbox"],
});

try {
  const page = await browser.newPage();
  page.setDefaultTimeout(0);
  await page.emulateMediaType("print");
  await page.goto(pathToFileURL(resolve(input)).href, { waitUntil: "load" });

  // Load the polyfill without letting it start on its own, then run it
  // and wait for every page to be laid out.
  await page.evaluate(() => {
    window.PagedConfig = { auto: false };
  });
  await page.addScriptTag({ path: polyfill });
  const pages = await page.evaluate(async () => {
    const flow = await window.PagedPolyfill.preview();
    return flow.total;
  });
  await page.waitForSelector(".pagedjs_pages");

  await page.pdf({
    path: output,
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    outline: true,
    tagged: true,
  });
  console.log(`Rendered ${pages} pages to ${output}`);
} finally {
  await browser.close();
}
