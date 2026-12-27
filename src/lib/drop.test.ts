import { test } from "node:test";
import assert from "node:assert/strict";
import { nextDrop } from "./drop.ts";

const next = (iso: string) => nextDrop(new Date(iso)).toISOString();

test("winter: 7pm Dublin is 19:00 UTC", () => {
  assert.equal(next("2026-12-27T12:00:00Z"), "2027-01-01T19:00:00.000Z");
});
test("summer: 7pm Dublin is 18:00 UTC", () => {
  assert.equal(next("2026-07-06T12:00:00Z"), "2026-07-10T18:00:00.000Z");
});
test("rolls over at exactly 7pm Friday", () => {
  assert.equal(next("2027-01-01T18:59:59Z"), "2027-01-01T19:00:00.000Z");
  assert.equal(next("2027-01-01T19:00:00Z"), "2027-01-08T19:00:00.000Z");
});
test("handles the spring and autumn clock changes", () => {
  assert.equal(next("2027-03-26T20:00:00Z"), "2027-04-02T18:00:00.000Z");
  assert.equal(next("2026-10-23T19:00:00Z"), "2026-10-30T19:00:00.000Z");
});
