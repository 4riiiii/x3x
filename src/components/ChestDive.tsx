import Image from "next/image";
import torso from "@/assets/torso.webp";

/**
 * A torso with its chest torn open onto a wall of eyes. Scrolling dives into the hole
 * (CSS only; browsers without scroll timelines, and reduced motion, get a still picture).
 */
export function ChestDive({ name, note }: { name: string; note: string }) {
  return (
    <section className="dive">
      <div className="dive-stage">
        <header className="relative z-10 bg-[#070303] px-4 py-2 text-center">
          <p className="font-hand text-2xl">{note}</p>
          <h1 className="display text-[clamp(2.5rem,10vw,5rem)]">{name}</h1>
        </header>
        <div className="dive-body">
          {/* Sits behind the picture, so it only shows through the torn chest. */}
          <div aria-hidden="true" className="eye-wall absolute top-[28%] left-[49%] h-[54%] w-[26%]" />
          <Image src={torso} alt="A torso pulling its own chest open onto a wall of eyes" preload sizes="(min-width: 640px) 560px, 92vw" className="relative h-auto w-full" />
          <a href="#inside" className="dive-label absolute top-[55%] left-[62%] flex min-h-11 -translate-x-1/2 items-center bg-[#070303] px-3 font-hand text-xl whitespace-nowrap text-[#ffd9b0] underline">
            look inside
          </a>
        </div>
      </div>
    </section>
  );
}
