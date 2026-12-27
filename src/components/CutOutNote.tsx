import Image, { type StaticImageData } from "next/image";
import { Fragment } from "react";
import a1 from "@/assets/letters/a1.webp";
import a2 from "@/assets/letters/a2.webp";
import d1 from "@/assets/letters/d1.webp";
import e1 from "@/assets/letters/e1.webp";
import f1 from "@/assets/letters/f1.webp";
import f2 from "@/assets/letters/f2.webp";
import i1 from "@/assets/letters/i1.webp";
import i2 from "@/assets/letters/i2.webp";
import l1 from "@/assets/letters/l1.webp";
import l2 from "@/assets/letters/l2.webp";
import l3 from "@/assets/letters/l3.webp";
import m1 from "@/assets/letters/m1.webp";
import o1 from "@/assets/letters/o1.webp";
import o2 from "@/assets/letters/o2.webp";
import r1 from "@/assets/letters/r1.webp";
import t1 from "@/assets/letters/t1.webp";
import t2 from "@/assets/letters/t2.webp";
import t3 from "@/assets/letters/t3.webp";
import y1 from "@/assets/letters/y1.webp";

/** "a little film for today", one cut-out per letter. */
const WORDS: StaticImageData[][] = [
  [a1],
  [l1, i1, t1, t2, l2, e1],
  [f1, i2, l3, m1],
  [f2, o1, r1],
  [t3, o2, d1, a2, y1],
];
const TILTS = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6", "-rotate-3", "rotate-2"];

export function CutOutNote() {
  return (
    <p className="mx-auto mt-6 flex max-w-2xl flex-wrap items-end justify-center gap-x-4 gap-y-1">
      <span className="sr-only">a little film for today</span>
      {WORDS.map((word, w) => (
        <Fragment key={w}>
          {/* From tablet width up, break as "a little film / for today". */}
          {w === 3 && <span className="hidden basis-full sm:block" />}
          <span aria-hidden="true" className="flex items-end gap-0.5">
          {word.map((letter, i) => (
            <Image key={i} src={letter} alt="" loading="eager" className={`h-9 w-auto drop-shadow-[0_2px_3px_rgb(67_32_46/0.45)] sm:h-11 ${TILTS[(w * 2 + i) % TILTS.length]}`} />
          ))}
          </span>
        </Fragment>
      ))}
    </p>
  );
}
