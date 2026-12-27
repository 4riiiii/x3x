export type Video = { type: "youtube"; id: string } | { type: "file"; src: string };

const ID = /^[A-Za-z0-9_-]{11}$/;

/** Reads a YouTube link or ID, or the path of your own file in public/videos. Anything else is no video. */
export function parseVideo(value: string): Video | null {
  const text = value.trim();
  if (/^\/videos\/[\w.-]+\.(mp4|webm)$/i.test(text)) return { type: "file", src: text };
  if (ID.test(text)) return { type: "youtube", id: text };
  if (!URL.canParse(text)) return null;
  const url = new URL(text);
  const host = url.hostname.replace(/^(www|m)\./, "");
  let id: string | null = null;
  if (host === "youtu.be") id = url.pathname.slice(1);
  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = url.searchParams.get("v") ?? /^\/(?:embed|shorts)\/([^/]+)/.exec(url.pathname)?.[1] ?? null;
  }
  return id && ID.test(id) ? { type: "youtube", id } : null;
}
