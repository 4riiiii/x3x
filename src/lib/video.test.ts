import assert from "node:assert/strict";
import { test } from "node:test";
import { parseVideo } from "./video.ts";

const youtube = { type: "youtube", id: "AAAAAAAAAAA" };

test("reads the usual YouTube link shapes", () => {
  for (const value of ["AAAAAAAAAAA", "https://youtu.be/AAAAAAAAAAA?t=3", "https://www.youtube.com/watch?v=AAAAAAAAAAA", "https://youtube.com/shorts/AAAAAAAAAAA"]) {
    assert.deepEqual(parseVideo(value), youtube, value);
  }
});

test("reads a file of your own", () => {
  assert.deepEqual(parseVideo("/videos/dinner.mp4"), { type: "file", src: "/videos/dinner.mp4" });
});

test("shows nothing for empty or unknown values", () => {
  for (const value of ["", "hello", "https://example.com/watch?v=AAAAAAAAAAA", "/videos/../secret.mp4"]) {
    assert.equal(parseVideo(value), null, value);
  }
});
