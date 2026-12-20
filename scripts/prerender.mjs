import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist");
const OUT = path.resolve("dist");

async function main() {
  // Ensure dist exists
  if (!fs.existsSync(path.join(DIST, "index.html"))) {
    console.error("dist/index.html not found. Run `npm run build` first.");
    process.exit(1);
  }

  let html = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

  // Try Puppeteer for full JS rendering; fall back to static HTML copy
  let rendered = html;
  try {
    // eslint-disable-next-line no-console
    const puppeteer = await import("puppeteer");
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    await page.goto("file://" + path.join(DIST, "index.html"), {
      waitUntil: "networkidle2",
      timeout: 30000,
    });
    rendered = await page.content();
    await browser.close();
    // eslint-disable-next-line no-console
    console.log("Pre-rendered with Puppeteer (full JS execution).");
  } catch (_err) {
    // Puppeteer not installed — use the built index.html as-is.
    // eslint-disable-next-line no-console
    console.warn(
      "Puppeteer not available. Using static dist/index.html. " +
        "Install puppeteer (`npm install -D puppeteer`) for full JS pre-rendering."
    );
  }

  fs.writeFileSync(path.join(OUT, "index.html"), rendered);
  // eslint-disable-next-line no-console
  console.log("Pre-render complete: dist/index.html");
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
