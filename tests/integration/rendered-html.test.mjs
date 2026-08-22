import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const repositoryRoot = new URL("../../", import.meta.url);

test("emits a complete static site for nginx", async () => {
  await access(new URL("out/index.html", repositoryRoot));
  await access(new URL("out/_next/static", repositoryRoot));
  await access(new URL("out/books/before-we-were-us/book.json", repositoryRoot));
});

test("pre-renders the configured product shell and metadata", async () => {
  const [html, productJson] = await Promise.all([
    readFile(new URL("out/index.html", repositoryRoot), "utf8"),
    readFile(new URL("config/product.json", repositoryRoot), "utf8"),
  ]);
  const product = JSON.parse(productJson);
  const expectedTitle = `${product.name} — ${product.tagline}`;

  assert.ok(html.includes(`<title>${expectedTitle}</title>`));
  assert.match(html, /Preparing your place in the story…/);
  assert.match(html, /\/og\.png/);
  assert.doesNotMatch(html, /vinext|site-creator|codex-preview/i);
});

test("ships the configured built-in book assets", async () => {
  const [book] = await Promise.all([
    readFile(new URL("out/books/before-we-were-us/book.json", repositoryRoot), "utf8"),
    access(new URL("out/books/before-we-were-us/book.epub", repositoryRoot)),
  ]);

  const parsed = JSON.parse(book);
  assert.equal(parsed.title, "Before We Were Us");
  assert.ok(parsed.parts.length > 0);
});
