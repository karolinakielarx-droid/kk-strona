import fs from "fs";
import path from "path";
import { createRequire } from "module";
import puppeteer from "puppeteer";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(
  require.resolve("axe-core/axe.min.js"),
  "utf8",
);

const BASE = process.env.AUDIT_BASE || "http://localhost:3000";
const OUT = path.join(process.cwd(), "audit-results");
fs.mkdirSync(OUT, { recursive: true });

const PAGES = [
  { id: "home-en", url: `${BASE}/` },
  { id: "home-pl", url: `${BASE}/pl` },
  { id: "about-en", url: `${BASE}/about` },
  { id: "case-rapala", url: `${BASE}/work/rapala` },
  { id: "karo-lab", url: `${BASE}/karo-lab` },
];

const CHROME =
  process.env.CHROME_PATH ||
  fs
    .readdirSync(
      "/var/folders/4j/q247mffd0kv9m15xcxl43blc0000gn/T/cursor-sandbox-cache/22deb0aa34496093343487920623aac2/puppeteer/chrome",
    )
    .map(
      (v) =>
        `/var/folders/4j/q247mffd0kv9m15xcxl43blc0000gn/T/cursor-sandbox-cache/22deb0aa34496093343487920623aac2/puppeteer/chrome/${v}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`,
    )
    .find((p) => fs.existsSync(p));

if (!CHROME) throw new Error("Chrome for Testing not found");

async function runAxe(browser, pageInfo) {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  // Skip home intro animation for stable audits
  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch {}
  });
  await page.goto(pageInfo.url, { waitUntil: "networkidle2", timeout: 60000 });
  await page.evaluate((url) => {
    document.querySelectorAll(".opn").forEach((el) => el.remove());
    document.documentElement.classList.remove("opn-on");
    document.documentElement.lang = url.includes("/pl") ? "pl" : "en";
    // Reveal content for stable contrast measurement after animations settle
    document.querySelectorAll(".reveal, .reveal-fade").forEach((el) => {
      el.classList.add("in");
    });
  }, pageInfo.url);
  await page.addScriptTag({ content: axeSource });
  const results = await page.evaluate(async () => {
    // eslint-disable-next-line no-undef
    return await axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
      },
    });
  });

  // Extra manual-ish checks in page context
  const extras = await page.evaluate(() => {
    const issues = [];
    const htmlLang = document.documentElement.lang;
    if (!htmlLang) issues.push("Missing html[lang]");

    const h = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((el) => ({
      t: el.tagName,
      text: (el.innerText || "").trim().slice(0, 60),
    }));
    let prev = 0;
    for (const x of h) {
      const lvl = +x.t.slice(1);
      if (prev && lvl > prev + 1)
        issues.push(`Heading skip ${prev}->${lvl}: ${x.text}`);
      prev = lvl;
    }

    const skip = document.querySelector("a.skip");
    if (!skip) issues.push("Missing skip link");

    // contrast of orange CTA sample if present
    const btn = document.querySelector(".btn--orange");
    if (btn) {
      const cs = getComputedStyle(btn);
      issues.push(
        `CTA btn--orange computed: color=${cs.color}; bg=${cs.backgroundColor}`,
      );
    }

    return { htmlLang, headingCount: h.length, issues, title: document.title };
  });

  // Open LAB if triggers exist
  let labNotes = [];
  const hasOpen = await page.$("[data-lab-open]");
  if (hasOpen) {
    await page.evaluate(() => {
      const b = document.querySelector("[data-lab-open]");
      if (b) b.click();
    });
    await page.waitForSelector("#lab.is-in, #lab:not([hidden])", {
      timeout: 3000,
    }).catch(() => null);
    const labState = await page.evaluate(() => {
      const lab = document.getElementById("lab");
      if (!lab) return { present: false };
      return {
        present: true,
        hidden: lab.hidden,
        ariaModal: lab.getAttribute("aria-modal"),
        role: lab.getAttribute("role"),
        hasClose: !!lab.querySelector(".lb-close"),
      };
    });
    labNotes.push(labState);
    await page.keyboard.press("Escape");
  }

  await page.close();
  return {
    id: pageInfo.id,
    url: pageInfo.url,
    violations: results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      helpUrl: v.helpUrl,
      nodes: v.nodes.slice(0, 5).map((n) => ({
        target: n.target,
        failureSummary: n.failureSummary,
      })),
      tags: v.tags,
    })),
    incomplete: results.incomplete.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.length,
    })),
    extras,
    labNotes,
  };
}

async function runLH(url, id) {
  const chrome = await chromeLauncher.launch({
    chromePath: CHROME,
    chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
  });
  try {
    const result = await lighthouse(url, {
      port: chrome.port,
      output: "json",
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "seo", "best-practices"],
      formFactor: "mobile",
      screenEmulation: {
        mobile: true,
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        disabled: false,
      },
    });
    const cats = result.lhr.categories;
    const audits = result.lhr.audits;
    const pick = (key) => {
      const a = audits[key];
      if (!a) return null;
      return {
        id: key,
        score: a.score,
        displayValue: a.displayValue,
        title: a.title,
      };
    };
    return {
      id,
      url,
      scores: {
        performance: Math.round((cats.performance?.score || 0) * 100),
        accessibility: Math.round((cats.accessibility?.score || 0) * 100),
        seo: Math.round((cats.seo?.score || 0) * 100),
        bestPractices: Math.round((cats["best-practices"]?.score || 0) * 100),
      },
      metrics: {
        lcp: pick("largest-contentful-paint"),
        cls: pick("cumulative-layout-shift"),
        tbt: pick("total-blocking-time"),
      },
      seoFails: Object.values(audits)
        .filter(
          (a) =>
            a.score !== null &&
            a.score < 1 &&
            (a.id.includes("seo") ||
              [
                "document-title",
                "meta-description",
                "http-status-code",
                "link-text",
                "crawlable-anchors",
                "is-crawlable",
                "robots-txt",
                "hreflang",
                "canonical",
                "structured-data",
              ].includes(a.id)),
        )
        .map((a) => ({ id: a.id, title: a.title, score: a.score })),
      a11yFails: Object.values(audits)
        .filter(
          (a) =>
            a.score !== null &&
            a.score < 1 &&
            result.lhr.categories.accessibility.auditRefs.some(
              (r) => r.id === a.id,
            ),
        )
        .map((a) => ({ id: a.id, title: a.title, score: a.score })),
    };
  } finally {
    await chrome.kill();
  }
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const axeReports = [];
for (const p of PAGES) {
  process.stdout.write(`axe ${p.id}...\n`);
  const r = await runAxe(browser, p);
  axeReports.push(r);
  fs.writeFileSync(path.join(OUT, `axe-${p.id}.json`), JSON.stringify(r, null, 2));
}
await browser.close();

const lhReports = [];
for (const p of PAGES) {
  process.stdout.write(`lh ${p.id}...\n`);
  const r = await runLH(p.url, p.id);
  lhReports.push(r);
  fs.writeFileSync(path.join(OUT, `lh-${p.id}.json`), JSON.stringify(r, null, 2));
}

const summary = { axeReports, lhReports, generatedAt: new Date().toISOString() };
fs.writeFileSync(path.join(OUT, "summary.json"), JSON.stringify(summary, null, 2));

console.log("\n=== AXE VIOLATIONS ===");
for (const r of axeReports) {
  console.log(
    `\n${r.id}: ${r.violations.length} violations, ${r.incomplete.length} incomplete`,
  );
  for (const v of r.violations) {
    console.log(`  [${v.impact}] ${v.id}: ${v.description} (${v.nodes.length} nodes)`);
  }
  if (r.extras.issues.length)
    console.log("  extras:", r.extras.issues.join(" | "));
}

console.log("\n=== LIGHTHOUSE ===");
for (const r of lhReports) {
  console.log(
    `${r.id}: Perf ${r.scores.performance} | A11y ${r.scores.accessibility} | SEO ${r.scores.seo} | BP ${r.scores.bestPractices} | LCP ${r.metrics.lcp?.displayValue} | CLS ${r.metrics.cls?.displayValue} | TBT ${r.metrics.tbt?.displayValue}`,
  );
  if (r.a11yFails.length)
    console.log("  a11y fails:", r.a11yFails.map((x) => x.id).join(", "));
  if (r.seoFails.length)
    console.log("  seo fails:", r.seoFails.map((x) => x.id).join(", "));
}
