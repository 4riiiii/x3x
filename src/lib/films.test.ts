import { test } from "node:test";
import assert from "node:assert/strict";
import data from "../data/films.json" with { type: "json" };

test("10 placeholder films, clearly marked, with no video IDs", () => {
  assert.equal(data.length, 10);
  for (const f of data) {
    assert.equal(f.youtubeId, "");
    assert.equal(f.isPlaceholder, true);
    assert.match(f.title, /^Placeholder /);
  }
  assert.equal(new Set(data.map((f) => f.slug)).size, 10);
});
test("runtimes follow the rules", () => {
  for (const f of data) {
    assert.ok(f.runtimeMinutes < 20, f.title);
    if (f.mood === "dinners-ready") assert.ok(f.runtimeMinutes >= 10 && f.runtimeMinutes <= 15, f.title);
  }
});
