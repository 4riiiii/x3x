import { test } from "node:test";
import assert from "node:assert/strict";
import data from "../data/lists.json" with { type: "json" };
import { parseVideo } from "./video.ts";

test("every listed film has a playable link, a title and runs under 20 minutes", () => {
  for (const film of Object.values(data).flat()) {
    assert.equal(parseVideo(film.url)?.type, "youtube", film.title);
    assert.ok(film.title && film.channel, film.url);
    assert.ok(film.minutes > 0 && film.minutes < 20, film.title);
  }
});
