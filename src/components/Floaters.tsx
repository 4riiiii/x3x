import Image, { type StaticImageData } from "next/image";
import blush from "@/assets/floaters/blush.webp";
import eyes from "@/assets/floaters/eyes.webp";
import grin from "@/assets/floaters/grin.webp";
import haha from "@/assets/floaters/haha.webp";
import happy from "@/assets/floaters/happy.webp";
import hmm from "@/assets/floaters/hmm.webp";
import love from "@/assets/floaters/love.webp";
import oh from "@/assets/floaters/oh.webp";
import party from "@/assets/floaters/party.webp";
import shy from "@/assets/floaters/shy.webp";
import sob from "@/assets/floaters/sob.webp";
import stars from "@/assets/floaters/stars.webp";
import tongue from "@/assets/floaters/tongue.webp";
import unicorn from "@/assets/floaters/unicorn.webp";
import yawn from "@/assets/floaters/yawn.webp";

const ALL = { blush, eyes, grin, haha, happy, hmm, love, oh, party, shy, sob, stars, tongue, unicorn, yawn } satisfies Record<string, StaticImageData>;
export type FloaterName = keyof typeof ALL;

/** A band of characters for small screens, or a column down one margin on wide ones. Never over a video. */
export function Floaters({ names, side }: { names: FloaterName[]; side?: "left" | "right" }) {
  return (
    <div aria-hidden="true" className={side ? `floaters-side floaters-${side}` : "floaters-band"}>
      {names.map((n, i) => (
        <Image
          key={n}
          src={ALL[n]}
          alt=""
          sizes="150px"
          className={`floater ${n === "unicorn" ? "floater-big" : ""}`}
          style={{ animationDelay: `${-i * 1.7}s`, animationDuration: `${6 + (i % 3) * 1.5}s` }}
        />
      ))}
    </div>
  );
}
