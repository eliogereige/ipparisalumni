import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const imagesDir = path.join(root, "public", "images");

const URLS = {
  registration: "https://sites.google.com/view/ipparisgraduatealumni/students-alumni-registration",
  home: "https://sites.google.com/view/ipparisgraduatealumni/home",
};

async function main() {
  await fs.mkdir(imagesDir, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  for (const [name, url] of Object.entries(URLS)) {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(3000);

    const data = await page.evaluate(() => {
      const allLinks = Array.from(document.querySelectorAll("a")).map((a) => ({
        text: (a.textContent || "").trim().slice(0, 80),
        href: a.href,
      }));

      const iframes = Array.from(document.querySelectorAll("iframe")).map((f) => ({
        src: f.src,
        w: f.offsetWidth,
        h: f.offsetHeight,
      }));

      const embeds = Array.from(document.querySelectorAll("[data-url], [data-form-url], embed")).map(
        (el) => ({
          tag: el.tagName,
          src: el.src || el.getAttribute("data-url") || el.getAttribute("data-form-url"),
        })
      );

      const formLinks = allLinks.filter(
        (l) =>
          l.href.includes("forms.gle") ||
          l.href.includes("docs.google.com/forms") ||
          /form|sign-up|signup/i.test(l.text)
      );

      const social = allLinks.filter(
        (l) =>
          l.href.includes("linkedin") ||
          l.href.includes("facebook") ||
          /linkedin|facebook/i.test(l.text)
      );

      const imgs = Array.from(document.querySelectorAll("img")).map((img) => {
        const parent = img.closest("a");
        return {
          src: img.src,
          alt: img.alt,
          parentHref: parent?.href || null,
        };
      });

      const textBlocks = Array.from(document.querySelectorAll("p, li, h1, h2, h3, span"))
        .map((el) => el.textContent?.trim())
        .filter((t) => t && t.length > 10 && t.length < 500);

      return { allLinks: allLinks.slice(0, 50), iframes, embeds, formLinks, social, imgs, textBlocks };
    });

    await fs.writeFile(
      path.join(root, "reference", `${name}-details.json`),
      JSON.stringify(data, null, 2)
    );
    console.log(name, JSON.stringify({ formLinks: data.formLinks, social: data.social, iframes: data.iframes }, null, 2));
  }

  // Download canonical assets
  const assets = {
    logo: "https://lh3.googleusercontent.com/sitesv/AA5AbUBTwhHjC8KO05w-EvZBFEcLQaCEolb8KNdLT1qrgepGBJ3RSd_tNsSQtWJs8yl6qp4A3tebKdmGx4eubeY3sWtfRI5GtajaPsRVdAYHBua6JVw99AzJo-gnFXe4Fx7TIeOCCtfvmcmyLuAsqcPvzOor-jsvwVqJTP4XZXCcC9lSnjQLoOhvsrEn=w400",
    linkedin: "https://lh3.googleusercontent.com/sitesv/AA5AbUCA-pmCtvVes5F6N4q-bLi4pvai6s-wVJBfFDl-cBhg9lNKvwY533LQXN9T3SXm_-NlvIAj0e5iYrEFKU3Q3JkHajOPMCm4n1wQ0YD7cxn789nE6NecEJVpBTM3Ddm-zv2c85bZzgZpmuhjyl677jiT5EhQkU5frNbJBtbGQET4IcUcHnOHedcgJkmqYclI17v9QefqK9YXxl9o=w128",
    facebook: "https://lh3.googleusercontent.com/sitesv/AA5AbUAUTd8AGRwB3WstHyWsJHJ7vl5nrwixaWe7b5_EqCM1ymWf-1PSNPMS8mg5DU2k0BgEPsJNWaZuijy86f4bu4X4dbZOsxS1mr3xmi_Agg8Mkax0slp7n-ut6Nw9OYBOIxMToBm0C0um9mFTxe41HAQkx3hYlVXuejqn2KQcJv2o65F47mXYl5wsUfalph_DSc8673HinmH29w=w128",
    registrationHero:
      "https://lh3.googleusercontent.com/sitesv/AA5AbUC48qI02ORHkjyCj725q88A4DTaZorh4r5OM4k6dCGHXBBv9wxD8riptuWBVX6Z773nGnplQOjXbNneMI17xXEX2K8T67dVBbjeeyT0YEpVkXStrDCEkY4t96RhwulYKLn-VK-hZfFvCkrR-sr5Phw4aH5q-TL5lHREKhOI7rrKB7rOT8foN8Ug=w400",
    aboutPresident:
      "https://lh3.googleusercontent.com/sitesv/AA5AbUCiw5BdLtxUNV1IbVsZ8wy10Ocf8Nbbw_QHh9isGyyS1trz-n1071sj1cfTkNtFYy1D9Z_3S4WYOBXH7eL_IOoeJhT7ZFcCkARf_d4xY-E5bjxYkAaqZ3fR_XGQVIgcZWJdA9_1RYM2hBxPmxTKbX-NVgL71-nHq9Ho3cW53CSdZylyCdb0blobbPk9BFtr6aKsZH6_9I1awjJl4vsL6zf2e3wowy63x2f75K0=w400",
    aboutVP:
      "https://lh3.googleusercontent.com/sitesv/AA5AbUBRWCUS5shXneF1rgG3YG1p_Q5JI-z0zgDAQvluUeEn1ghPlHHENRP23P5uJcA7ZVclScEpQ2iQczge0Iw4YUi0A4BcvhYChUrFDf1qcuKMCLq7PA-d-RyG7rkw69gJ48YcAg-b7oSxSYooThn4Oe0noq_vNE25t7D3y6qPP2NlS8y_5FbuBAKGAYoDWkanRhHGTFVCuL7X9H7ptLrzwj1ifylCw50JhzcN8VU=w400",
  };

  const context = await browser.newContext();
  for (const [name, url] of Object.entries(assets)) {
    const res = await context.request.get(url);
    if (res.ok()) {
      const buf = await res.body();
      await fs.writeFile(path.join(imagesDir, `${name}.jpg`), buf);
      console.log("saved", name);
    } else {
      console.log("failed", name, res.status());
    }
  }

  await browser.close();
}

main();
