import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, "..", "public", "images");

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(
    "https://sites.google.com/view/ipparisgraduatealumni/students-alumni-registration",
    { waitUntil: "networkidle", timeout: 60000 }
  );
  await page.waitForTimeout(3000);

  const imgs = await page.evaluate(() =>
    Array.from(document.querySelectorAll("img")).map((img) => ({
      src: img.src,
      w: img.naturalWidth,
      h: img.naturalHeight,
      alt: img.alt,
    }))
  );
  console.log(imgs);

  const qr = imgs.find((i) => i.w >= 150 && i.w <= 450 && Math.abs(i.w - i.h) < 50);
  if (qr) {
    const context = await browser.newContext();
    const res = await context.request.get(qr.src);
    if (res.ok()) {
      await fs.writeFile(path.join(imagesDir, "registration-qr.jpg"), await res.body());
      console.log("saved qr", qr.w, qr.h);
    }
  }

  await browser.close();
}

main();
