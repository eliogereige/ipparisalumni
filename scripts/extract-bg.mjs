import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto("https://sites.google.com/view/ipparisgraduatealumni/home", {
    waitUntil: "networkidle",
    timeout: 60000,
  });
  await page.waitForTimeout(3000);

  const data = await page.evaluate(() => {
    const urls = [];
    document.querySelectorAll("*").forEach((el) => {
      const bg = getComputedStyle(el).backgroundImage;
      if (bg && bg !== "none" && bg.includes("url")) urls.push({ bg, tag: el.tagName, h: el.offsetHeight });
    });
    const allImgs = Array.from(document.querySelectorAll("img")).map((i) => ({
      src: i.src,
      w: i.naturalWidth,
      h: i.naturalHeight,
    }));
    return { backgrounds: urls.slice(0, 15), allImgs };
  });
  console.log(JSON.stringify(data, null, 2));
  await browser.close();
}

main();
