import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const pages = ["index", "profile", "food", "destination"];
const load = (path) => readFileSync(resolve(root, path), "utf8");
const sources = new Map(pages.map((name) => [`${name}.html`, load(`${name}.html`)]));
const attributes = (html, attribute) =>
  Array.from(html.matchAll(new RegExp(`\\b${attribute}="([^"]*)"`, "g")), (match) => match[1]);

function checkFile(source, path) {
  const file = resolve(root, dirname(source), path);
  assert.ok(file.startsWith(root), path);
  assert.ok(readdirSync(dirname(file)).includes(file.slice(dirname(file).length + 1)), path);
  assert.ok(statSync(file).size > 0, path);
}

test("Semua aset dan tautan internal valid, termasuk kapitalisasi dan fragmen", () => {
  for (const [name, html] of sources) {
    const files = [...attributes(html, "href"), ...attributes(html, "src")];
    for (const url of files) {
      if (url.startsWith("https://")) continue;
      const [file, id] = url.split("#");
      if (file) checkFile(name, file);
      if (id) assert.ok(attributes(sources.get(file || name), "id").includes(id), url);
    }
    for (const set of attributes(html, "srcset")) {
      for (const item of set.split(",")) checkFile(name, item.trim().split(/\s+/)[0]);
    }
  }
  for (const name of readdirSync(resolve(root, "css"))) {
    const file = `css/${name}`;
    for (const [, url] of load(file).matchAll(/url\("([^"]+)"\)/g)) checkFile(file, url);
  }
});

test("Tautan lama tetap mencapai tujuan", () => {
  for (const [file, ids] of [
    ["index.html", ["home", "biodata", "bekasi", "socialmedia"]],
    ["profile.html", ["overview", "how-does-it-work", "inspiration"]]
  ]) {
    const available = attributes(sources.get(file), "id");
    for (const id of ids) assert.ok(available.includes(id), id);
  }
});

test("Navigasi, struktur dan informasi sosial konsisten", () => {
  const titles = new Set();
  const summaries = new Set();
  const covers = new Set();
  const home = sources.get("index.html");
  for (const [name, html] of sources) {
    assert.equal(html.match(/<h1\b/g)?.length, 1, name);
    assert.equal(html.match(/<main\b/g)?.length, 1, name);
    const ids = attributes(html, "id");
    assert.equal(new Set(ids).size, ids.length);
    const menu = html.match(/<div id="navigation">([\s\S]*?)<\/div>/)[1];
    assert.deepEqual(attributes(menu, "href").map(url => url.replace("index.html#", "#")),
      ["#biodata", "#proyek", "profile.html", "#socialmedia"]);
    assert.equal(html.match(/<footer[\s\S]*?<\/footer>/)[0], home.match(/<footer[\s\S]*?<\/footer>/)[0]);
    titles.add(html.match(/<title>(.+)<\/title>/)[1]);
    summaries.add(html.match(/name="description"\s+content="([^"]+)"/)[1]);
    const image = html.match(/property="og:image"\s+content="([^"]+)"/)[1];
    checkFile(name, image);
    covers.add(image);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(schema["@type"], name === "index.html" ? "Person" : "Article");
  }
  for (const values of [titles, summaries, covers]) assert.equal(values.size, sources.size);
});

test("Gambar berdimensi tetap, satu gambar utama, tanpa muatan CDN", () => {
  for (const [name, html] of sources) {
    assert.doesNotMatch(html, /<(?:link|script|img)\b[^>]*(?:src|href)="https?:/i);
    assert.equal(html.match(/fetchpriority="high"/g)?.length, 1, name);
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      for (const key of ["width", "height", "alt"]) assert.equal(attributes(tag, key).length, 1);
      if (tag.includes("srcset=")) assert.match(tag, /sizes="/);
      assert.notEqual(tag.includes('loading="lazy"'), tag.includes('fetchpriority="high"'));
    }
  }
});
