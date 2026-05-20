import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, "..", "public", "images");

async function download(context, url, name) {
  const res = await context.request.get(url.replace(/=w\d+$/, "=w1280"));
  if (res.ok()) {
    await fs.writeFile(path.join(imagesDir, name), await res.body());
    console.log("saved", name);
  }
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  for (const slug of ["industry-partners", "about-us"]) {
    await page.goto(`https://sites.google.com/view/ipparisgraduatealumni/${slug}`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await page.waitForTimeout(2500);

    const bg = await page.evaluate(() => {
      for (const el of document.querySelectorAll("*")) {
        const bgImg = getComputedStyle(el).backgroundImage;
        if (bgImg && bgImg.includes("url") && el.offsetHeight >= 300) {
          const m = bgImg.match(/url\("([^"]+)"/);
          if (m) return m[1];
        }
      }
      return null;
    });

    const links = await page.evaluate(() =>
      Array.from(document.querySelectorAll("a"))
        .map((a) => ({ text: (a.textContent || "").trim(), href: a.href }))
        .filter((l) => l.text.length > 2)
    );

    await fs.writeFile(
      path.join(__dirname, "..", "reference", `${slug}-links.json`),
      JSON.stringify({ bg, links }, null, 2)
    );

    if (bg) await download(context, bg, `${slug}-hero.jpg`);
  }

  await browser.close();
}

main();
