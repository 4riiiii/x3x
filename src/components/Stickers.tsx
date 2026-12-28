import Image, { type StaticImageData } from "next/image";
import blush from "@/assets/stickers/blush.webp";
import eyes from "@/assets/stickers/eyes.webp";
import grin from "@/assets/stickers/grin.webp";
import haha from "@/assets/stickers/haha.webp";
import happy from "@/assets/stickers/happy.webp";
import hmm from "@/assets/stickers/hmm.webp";
import love from "@/assets/stickers/love.webp";
import oh from "@/assets/stickers/oh.webp";
import party from "@/assets/stickers/party.webp";
import shy from "@/assets/stickers/shy.webp";
import sob from "@/assets/stickers/sob.webp";
import stars from "@/assets/stickers/stars.webp";
import tongue from "@/assets/stickers/tongue.webp";
import unicorn from "@/assets/stickers/unicorn.webp";
import yawn from "@/assets/stickers/yawn.webp";

const ALL = { blush, eyes, grin, haha, happy, hmm, love, oh, party, shy, sob, stars, tongue, unicorn, yawn } satisfies Record<string, StaticImageData>;
type Name = keyof typeof ALL;

/** name, width in rem, angle in degrees, nudge up or down in rem */
type Placed = [Name, number, number, number];

/** A loose handful stuck across the page, between the other things on it. */
export function StickerBand({ stickers, small }: { stickers: Placed[]; small?: boolean }) {
  return (
    <div aria-hidden="true" className={`sticker-band ${small ? "sticker-band-small" : ""}`}>
      {stickers.map(([name, width, angle, nudge]) => (
        <Image key={name} src={ALL[name]} alt="" sizes="200px" className="sticker" style={{ width: `${width}rem`, rotate: `${angle}deg`, translate: `0 ${nudge}rem` }} />
      ))}
    </div>
  );
}

/** name, how far down (%), how far into the margin (0 edge, 1 by the column), width in rem, angle */
type Stuck = [Name, number, number, number, number];

/** Wide screens only: stickers slapped down the two margins. Never over a video. */
export function StickerMargin({ side, stickers }: { side: "left" | "right"; stickers: Stuck[] }) {
  return (
    <div aria-hidden="true" className={`sticker-margin sticker-${side}`}>
      {stickers.map(([name, top, across, width, angle]) => (
        <Image
          key={name}
          src={ALL[name]}
          alt=""
          sizes="200px"
          className="sticker absolute"
          style={{ top: `${top}%`, [side]: `calc((100% - min(${width}rem, 100%)) * ${across})`, width: `min(${width}rem, 100%)`, rotate: `${angle}deg` }}
        />
      ))}
    </div>
  );
}
