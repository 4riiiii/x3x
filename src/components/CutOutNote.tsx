import Image, { type StaticImageData } from "next/image";
import { Fragment } from "react";
import a from "@/assets/letters/a.webp";
import d from "@/assets/letters/d.webp";
import e from "@/assets/letters/e.webp";
import f from "@/assets/letters/f.webp";
import i from "@/assets/letters/i.webp";
import l from "@/assets/letters/l.webp";
import m from "@/assets/letters/m.webp";
import o from "@/assets/letters/o.webp";
import r from "@/assets/letters/r.webp";
import t from "@/assets/letters/t.webp";
import y from "@/assets/letters/y.webp";

const LETTERS: Record<string, StaticImageData> = { a, d, e, f, i, l, m, o, r, t, y };
const WORDS = ["a", "little", "film", "for", "today"];
const TILTS = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6", "-rotate-3", "rotate-2"];

/** A line spelled in black and white newsprint cut-outs. */
export function CutOutNote() {
  return (
    <p className="mx-auto mt-6 flex max-w-2xl flex-wrap items-end justify-center gap-x-4 gap-y-1">
      <span className="sr-only">{WORDS.join(" ")}</span>
      {WORDS.map((word, w) => (
        <Fragment key={word}>
          {/* From tablet width up, break as "a little film / for today". */}
          {w === 3 && <span className="hidden basis-full sm:block" />}
          <span aria-hidden="true" className="flex items-end gap-0.5">
            {[...word].map((letter, n) => (
              <Image key={n} src={LETTERS[letter]} alt="" loading="eager" className={`h-10 w-auto drop-shadow-[0_2px_3px_rgb(67_32_46/0.5)] sm:h-12 ${TILTS[(w * 2 + n) % TILTS.length]}`} />
            ))}
          </span>
        </Fragment>
      ))}
    </p>
  );
}
