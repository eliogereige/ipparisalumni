import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, "..", "public", "images");

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto("https://sites.google.com/view/ipparisgraduatealumni/home", {
    waitUntil: "networkidle",
    timeout: 60000,
  });
  await page.waitForTimeout(3000);

  const imgs = await page.evaluate(() =>
    Array.from(document.querySelectorAll("img"))
      .map((img) => ({
        src: img.src,
        w: img.naturalWidth,
        h: img.naturalHeight,
        alt: img.alt,
      }))
      .filter((i) => i.w > 400)
  );

  console.log(JSON.stringify(imgs, null, 2));

  const context = await browser.newContext();
  const hero = imgs.find((i) => i.w > 800 && !i.alt);
  if (hero) {
    const res = await context.request.get(hero.src);
    if (res.ok()) {
      await fs.mkdir(imagesDir, { recursive: true });
      await fs.writeFile(path.join(imagesDir, "home-hero.jpg"), await res.body());
      console.log("saved home-hero.jpg");
    }
  }

  await page.goto(
    "https://sites.google.com/view/ipparisgraduatealumni/students-alumni-registration",
    { waitUntil: "networkidle", timeout: 60000 }
  );
  await page.waitForTimeout(3000);

  const regImgs = await page.evaluate(() =>
    Array.from(document.querySelectorAll("img"))
      .map((img) => ({ src: img.src, w: img.naturalWidth, h: img.naturalHeight }))
      .filter((i) => i.w > 600 && i.w < 2000)
  );
  console.log("reg", regImgs);

  const desk = regImgs.find((i) => i.w >= 1000) || regImgs[0];
  if (desk) {
    const res = await context.request.get(desk.src);
    if (res.ok()) {
      await fs.writeFile(path.join(imagesDir, "registration-hero-banner.jpg"), await res.body());
      console.log("saved registration-hero-banner.jpg");
    }
  }

  // QR code image on registration
  const qr = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll("img"));
    return imgs
      .map((img) => ({ src: img.src, w: img.naturalWidth, h: img.naturalHeight }))
      .find((i) => i.w >= 200 && i.w <= 500 && i.h >= 200);
  });
  if (qr) {
    const res = await context.request.get(qr.src);
    if (res.ok()) {
      await fs.writeFile(path.join(imagesDir, "registration-qr.jpg"), await res.body());
      console.log("saved registration-qr.jpg");
    }
  }

  await browser.close();
}

main();
