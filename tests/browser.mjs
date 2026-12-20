import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { once } from "node:events";
import { extname } from "node:path";
import axe from "axe-core";
import { chromium } from "playwright-core";

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
const server = createServer(async (req, res) => {
  const file = new URL(req.url, "http://localhost").pathname.match(
    /^\/jiddan-journey\/((?:css\/|images\/|fonts\/)?[\w-]+\.\w+)$/,
  )?.[1];
  if (!file || !mime[extname(file)]) {
    res.writeHead(404).end();
    return;
  }
  try {
    const data = await readFile(new URL(`../${file}`, import.meta.url));
    res.writeHead(200, { "Content-Type": mime[extname(file)] }).end(data);
  } catch (error) {
    res.writeHead(error.code === "ENOENT" ? 404 : 500).end();
  }
});

const widths = [320, 375, 390, 768, 1024, 1440];
const pages = ["index", "profile", "food", "destination"];
const problems = [];
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });
server.listen(0, "127.0.0.1");
await once(server, "listening");
const root = `http://127.0.0.1:${server.address().port}/jiddan-journey/`;

async function openPage(width, js = true) {
  const tab = await browser.newPage({
    viewport: { width, height: width >= 1024 ? 900 : 844 },
    javaScriptEnabled: js,
    reducedMotion: "reduce",
    hasTouch: width < 768,
  });
  tab.setDefaultTimeout(6000);
  tab.on("pageerror", error => problems.push(error.message));
  tab.on("console", msg => {
    if (msg.type() === "error") problems.push(msg.text());
  });
  tab.on("response", res => {
    if (!res.ok()) problems.push(`${res.status()} ${res.url()}`);
  });
  return tab;
}

async function checkAccessibility(tab, description) {
  await tab.addScriptTag({ content: axe.source });
  const failures = await tab.evaluate(async () => {
    const result = await window.axe.run({
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    });
    return result.violations.map(issue => [issue.id, issue.nodes.map(node => node.target)]);
  });
  assert.deepEqual(failures, [], description);
}

async function checkPages(width) {
  const tab = await openPage(width);
  for (const name of pages) {
    await tab.goto(`${root}${name}.html`);
    const description = `${name} @ ${width}`;
    const errors = await tab.evaluate(async () => {
      const issues = [];
      await document.fonts.ready;
      if (![...document.fonts].every(f => f.status === "loaded")) issues.push("font");
      for (const img of document.images) {
        img.loading = "eager";
        await img.decode();
      }
      if (document.documentElement.scrollWidth > innerWidth) issues.push("overflow");
      const title = document.querySelector("h1").getBoundingClientRect();
      if (document.querySelector("header").getBoundingClientRect().bottom > title.top) issues.push("header");
      for (const element of document.querySelectorAll("a, h1, h2, h3, img, p, button")) {
        const bounds = element.getBoundingClientRect();
        if (bounds.left < -1 || bounds.right > innerWidth + 1) issues.push(element.outerHTML.slice(0, 100));
      }
      if (document.getAnimations().length) issues.push("reduced motion");
      return issues;
    });
    assert.deepEqual(errors, [], description);
    if (width === 390 || width === 1440) await checkAccessibility(tab, description);
    const menu = tab.locator(".menu");
    if (await menu.isVisible()) {
      await menu.click();
      assert.equal(await tab.locator("#navigation a:visible").count(), 4);
      await tab.keyboard.press("Escape");
      assert.equal(await tab.locator("#navigation").isVisible(), false);
      assert.equal(await tab.locator(".menu:focus").count(), 1);
    } else {
      assert.equal(await tab.locator("#navigation a:visible").count(), 4);
    }
    for (const link of await tab.locator(".topics a").all()) {
      await link.click();
      assert.equal(new URL(tab.url()).hash, await link.getAttribute("href"));
    }
  }
  await tab.close();
}

async function interact() {
  const tab = await openPage(390);
  await tab.goto(`${root}index.html`);
  await tab.keyboard.press("Tab");
  assert.equal(await tab.locator(".skip:focus-visible").count(), 1);
  await tab.keyboard.press("Enter");
  assert.equal(await tab.locator("main:focus").count(), 1);
  await tab.locator(".menu").tap();
  await checkAccessibility(tab, "Menu terbuka");
  await tab.locator('#navigation a[href="#biodata"]').tap();
  assert.equal(new URL(tab.url()).hash, "#biodata");
  assert.equal(await tab.locator("#navigation").isVisible(), false);
  await tab.locator("summary").press("Enter");
  assert.equal(await tab.locator("blockquote").isVisible(), true);
  await tab.locator(".action").tap();
  assert.equal(new URL(tab.url()).hash, "#proyek");
  for (const link of await tab.locator(".screen").all()) {
    await link.press("Enter");
    await tab.locator("dialog img").evaluate(img => img.decode());
    assert.equal(await tab.locator("dialog button:focus").count(), 1);
    await checkAccessibility(tab, "Pratinjau proyek");
    await tab.keyboard.press("Escape");
    assert.equal(await tab.locator(".screen:focus").count(), 1);
    await link.tap();
    await tab.locator("dialog button").tap();
    assert.equal(await tab.locator("dialog").isVisible(), false);
  }
  await tab.locator(".cover .teaser").tap();
  await tab.waitForURL("**/profile.html#how-does-it-work");
  await tab.locator(".more a").first().tap();
  await tab.waitForURL("**/food.html");
  await tab.locator(".back").tap();
  assert.equal(new URL(tab.url()).hash, "#home");
  await tab.close();
}

try {
  for (const width of widths) await checkPages(width);
  await interact();
  for (const width of [320, 1024, 1440]) {
    const tab = await openPage(width, false);
    for (const name of pages) {
      await tab.goto(`${root}${name}.html`);
      assert.equal(await tab.locator("#navigation a:visible").count(), 4);
      assert.equal(await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await tab.locator("#navigation a").first().click();
      await tab.waitForURL("**/index.html#biodata");
    }
    await tab.close();
  }
  assert.deepEqual(problems, []);
  process.stdout.write("Lulus: 24 tampilan, 12 tanpa JS, 11 pemeriksaan axe, navigasi dan interaksi.\n");
} finally {
  await browser.close();
  server.close();
}
