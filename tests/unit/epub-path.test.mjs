import assert from "node:assert/strict";
import test from "node:test";
import { hasReaderContent, isReaderBlock, resolvePath } from "../../features/reader/epub/parse-epub.ts";

test("resolves manifest entries when the package document is at the EPUB root", () => {
  assert.equal(resolvePath("", "titlepage.xhtml"), "titlepage.xhtml");
});

test("resolves manifest entries relative to a nested package document", () => {
  assert.equal(resolvePath("OEBPS", "text/chapter-1.xhtml"), "OEBPS/text/chapter-1.xhtml");
  assert.equal(resolvePath("OEBPS/content", "../text/chapter-1.xhtml"), "OEBPS/text/chapter-1.xhtml");
});

const element = (tagName, { semantic = false, nestedBlock = false, textContent = "Text" } = {}) => ({
  tagName,
  textContent,
  matches: () => semantic,
  querySelector: () => nestedBlock ? {} : null,
});

test("imports leaf divs used as paragraphs by older EPUBs", () => {
  assert.equal(isReaderBlock(element("DIV")), true);
  assert.equal(isReaderBlock(element("div")), true);
  assert.equal(isReaderBlock(element("DIV", { nestedBlock: true })), false);
  assert.equal(isReaderBlock(element("P", { semantic: true })), true);
});

test("ignores image-only spine blocks while retaining readable text", () => {
  assert.equal(hasReaderContent(element("P", { textContent: "  " })), false);
  assert.equal(hasReaderContent(element("P", { textContent: "Readable prose" })), true);
  assert.equal(hasReaderContent(element("HR", { semantic: true, textContent: "" })), true);
});
