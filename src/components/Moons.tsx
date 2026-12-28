import Image from "next/image";
import amber from "@/assets/moons/amber.webp";
import asleep from "@/assets/moons/asleep.webp";
import blood from "@/assets/moons/blood.webp";
import brass from "@/assets/moons/brass.webp";
import cat from "@/assets/moons/cat.webp";
import dotted from "@/assets/moons/dotted.webp";
import gold from "@/assets/moons/gold.webp";
import grin from "@/assets/moons/grin.webp";
import kiss from "@/assets/moons/kiss.webp";
import kittens from "@/assets/moons/kittens.webp";
import pale from "@/assets/moons/pale.webp";
import silver from "@/assets/moons/silver.webp";
import stars from "@/assets/moons/stars.webp";
import wide from "@/assets/moons/wide.webp";
import yellow from "@/assets/moons/yellow.webp";

const MOONS = { amber, asleep, blood, brass, cat, dotted, gold, grin, kiss, kittens, pale, silver, stars, wide, yellow };
type Name = keyof typeof MOONS;

/** name, width in rem, tilt in degrees. Their backgrounds are true black, so they belong on a black page. */
type Placed = [Name, number, number];

export function MoonRow({ moons, className = "" }: { moons: Placed[]; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-evenly gap-2 ${className}`}>
      {moons.map(([name, width, tilt]) => (
        <Image key={name} src={MOONS[name]} alt="" sizes={`${width * 16}px`} style={{ width: `${width}rem`, rotate: `${tilt}deg` }} className="h-auto min-w-0" />
      ))}
    </div>
  );
}

/** A still column down one side, on screens wide enough to have sides. */
export function MoonColumn({ side, moons }: { side: "left" | "right"; moons: Placed[] }) {
  return (
    <div aria-hidden="true" className={`hidden flex-1 flex-col justify-around gap-6 lg:flex ${side === "left" ? "order-first" : "order-last"}`}>
      {moons.map(([name, width, tilt], i) => (
        <Image key={name} src={MOONS[name]} alt="" sizes={`${width * 16}px`} style={{ width: `${width}rem`, rotate: `${tilt}deg` }} className={`h-auto ${i % 2 === (side === "left" ? 0 : 1) ? "self-start" : "self-end"}`} />
      ))}
    </div>
  );
}
