import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { createReadingLocation, readReadingLocation } from "../../features/reader/model/reading-position.ts";

const point = { anchor: "part-2:section:3", anchorOffset: .35, progress: .42, scrollTop: 1240 };

test("round-trips an anchored reading location", () => {
  const location = createReadingLocation("part-2", 1, point, 12345);
  assert.deepEqual(readReadingLocation(JSON.stringify(location)), location);
});

test("clamps persisted progress and scroll position", () => {
  const location = createReadingLocation("part-2", 1, { ...point, progress: 4, scrollTop: -20 }, 12345);
  assert.equal(location.point.progress, 1);
  assert.equal(location.point.scrollTop, 0);
});

test("rejects malformed or unsupported saved locations", () => {
  assert.equal(readReadingLocation("not-json"), null);
  assert.equal(readReadingLocation(JSON.stringify({ version: 2, partId: "part-2", partIndex: 1, point, updatedAt: 12345 })), null);
  assert.equal(readReadingLocation(JSON.stringify({ version: 1, partId: "part-2", partIndex: -1, point, updatedAt: 12345 })), null);
});

test("keeps the manual bookmark separate from resume progress and exposes it throughout the reader", async () => {
  const [reader, toolbar, minimap, css] = await Promise.all([
    readFile(new URL("../../features/reader/reader.tsx", import.meta.url), "utf8"),
    readFile(new URL("../../features/reader/components/reader-toolbar.tsx", import.meta.url), "utf8"),
    readFile(new URL("../../features/reader/components/reader-minimap.tsx", import.meta.url), "utf8"),
    readFile(new URL("../../app/globals.css", import.meta.url), "utf8"),
  ]);

  const commitStart = reader.indexOf("const commitPosition");
  const commitEnd = reader.indexOf("\n\n  useEffect", commitStart);
  assert.match(reader, /bookmarkLocationKey\(book\)/);
  assert.match(reader, /setSessionBookmark\(location\)/);
  assert.doesNotMatch(reader.slice(commitStart, commitEnd), /setSessionBookmark/);
  assert.doesNotMatch(reader, /nextSessionBookmarkRef|beginNextSession/);
  assert.match(reader, /addEventListener\("pagehide", saveStop\)/);
  assert.match(reader, /document\.visibilityState === "hidden"/);
  assert.match(reader, /getScrollTarget\(reader, sessionBookmark\.point\) - bookmarkReturnInset/);
  assert.match(toolbar, /className=\{`bookmark-action/);
  assert.match(reader, /className="status-bookmark"/);
  assert.match(reader, /className="reading-bookmark"/);
  assert.match(minimap, /className="map-bookmark"/);
  assert.match(minimap, /bookmarkProgress/);
  assert.match(css, /\.map-bookmark\s*\{/);
  assert.match(css, /\.bookmark-action-icon\s*\{/);
  assert.match(css, /\.reading-bookmark\s*\{/);
  assert.match(css, /\.status-bookmark\s*\{/);
});
