import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const refDir = path.join(root, "reference");
const screenshotDir = path.join(refDir, "screenshots");
const imagesDir = path.join(root, "public", "images");

const BASE = "https://sites.google.com/view/ipparisgraduatealumni";
const PAGES = [
  { slug: "home", url: `${BASE}/home` },
  { slug: "students-alumni-registration", url: `${BASE}/students-alumni-registration` },
  { slug: "industry-partners", url: `${BASE}/industry-partners` },
  { slug: "about-us", url: `${BASE}/about-us` },
];

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function downloadImage(context, url, filename) {
  try {
    const res = await context.request.get(url);
    if (!res.ok()) return false;
    const buf = await res.body();
    await fs.writeFile(path.join(imagesDir, filename), buf);
    return true;
  } catch {
    return false;
  }
}

async function extractStyles(page) {
  return page.evaluate(() => {
    const pick = (el) => {
      if (!el) return null;
      const s = getComputedStyle(el);
      return {
        color: s.color,
        backgroundColor: s.backgroundColor,
        fontFamily: s.fontFamily,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight,
        lineHeight: s.lineHeight,
        padding: s.padding,
        margin: s.margin,
        borderBottom: s.borderBottom,
        textDecoration: s.textDecoration,
      };
    };

    const navLinks = Array.from(document.querySelectorAll("nav a, [role='navigation'] a, a")).filter(
      (a) => a.textContent && /Home|Students|Industry|About/i.test(a.textContent)
    );

    const footerLinks = Array.from(document.querySelectorAll("a")).filter((a) =>
      /LinkedIn|Facebook|Contact/i.test(a.textContent || "")
    );

    const iframes = Array.from(document.querySelectorAll("iframe")).map((f) => ({
      src: f.src,
      width: f.width || f.getAttribute("width"),
      height: f.height || f.getAttribute("height"),
      style: f.getAttribute("style"),
    }));

    const imgs = Array.from(document.querySelectorAll("img"))
      .filter((img) => img.src && img.naturalWidth > 40)
      .map((img) => ({
        src: img.src,
        alt: img.alt,
        width: img.naturalWidth,
        height: img.naturalHeight,
      }));

    const h1 = document.querySelector("h1");
    const h2 = document.querySelector("h2");
    const body = document.body;

    return {
      body: pick(body),
      h1: pick(h1),
      h2: pick(h2),
      navSample: pick(navLinks[0]),
      footerSample: pick(footerLinks[0]),
      navLinks: navLinks.slice(0, 8).map((a) => ({
        text: a.textContent?.trim(),
        href: a.href,
      })),
      footerLinks: footerLinks.map((a) => ({
        text: a.textContent?.trim(),
        href: a.href,
      })),
      iframes,
      images: imgs,
      pageTitle: document.title,
    };
  });
}

async function main() {
  await ensureDir(screenshotDir);
  await ensureDir(imagesDir);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  });

  const allData = { pages: {}, assets: [] };
  let imgIndex = 0;

  for (const { slug, url } of PAGES) {
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: path.join(screenshotDir, `${slug}.png`),
      fullPage: true,
    });

    const data = await extractStyles(page);
    allData.pages[slug] = data;

    for (const img of data.images) {
      const ext = img.src.includes(".png") ? "png" : "jpg";
      const name = `${slug}-${imgIndex++}.${ext}`;
      const ok = await downloadImage(context, img.src, name);
      if (ok) {
        allData.assets.push({ page: slug, file: name, original: img.src, alt: img.alt });
      }
    }

    await page.close();
  }

  await fs.writeFile(
    path.join(refDir, "tokens.json"),
    JSON.stringify(allData, null, 2),
    "utf-8"
  );

  await browser.close();
  console.log("Capture complete:", path.join(refDir, "tokens.json"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
