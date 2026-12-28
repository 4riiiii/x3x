import Image from "next/image";
import silverStar from "@/assets/silver-star.webp";
import { filmsInList, LISTS } from "@/lib/lists";
import { PICTURES } from "@/lib/pictures";
import { Star } from "@/components/bits";
import { Countdown } from "@/components/Countdown";
import { CutOutNote } from "@/components/CutOutNote";
import { PaperList } from "@/components/PaperList";
import { SurpriseMe } from "@/components/SurpriseMe";
import { Desk } from "@/components/Desk";
import { parseVideo } from "@/lib/video";
import { FILMS } from "@/lib/films";
import { SITE_NAME } from "@/lib/site";
import kitten from "@/assets/kitten.webp";
import sequinStar from "@/assets/sequin-star.webp";
import handset from "@/assets/handset.webp";

const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1"];

export default function Home() {
  return (
    <>
      <section className="paper-rose relative px-4 pt-4 pb-5 text-center lg:pb-12">
        {/* Hangs from the underside of the bar above; the extra cord is clipped by this box. */}
        <div className="pointer-events-none absolute inset-x-0 top-[42px] bottom-0 overflow-hidden">
          <Image
            src={handset}
            alt=""
            sizes="(min-width: 1024px) 120px, 64px"
            className="absolute right-0 bottom-20 h-auto w-16 drop-shadow-[0_8px_12px_rgb(67_32_46/0.45)] sm:right-6 sm:w-24 lg:right-6 lg:bottom-16 lg:w-[110px] xl:right-12 xl:w-[120px]"
          />
        </div>
        <div className="relative mx-auto max-w-5xl">
          <p className="flex justify-between gap-2 border border-paper/70 px-3 py-1 text-xs">
            <span>@{SITE_NAME.toLowerCase()}</span>
            <span>short films &amp; sketches</span>
            <span>free to watch</span>
          </p>
          <h1 className="mt-10">
            <span className="label text-2xl sm:text-4xl">what are you in the</span>
            <span className="display mt-2 block text-[clamp(5rem,27vw,15rem)]">Mood</span>
            <span className="display block text-[clamp(2.5rem,11vw,6rem)] italic">for?</span>
          </h1>
          <Star className="absolute left-0 top-24 size-12 -rotate-12 sm:left-16 sm:size-24" />
          <Image
            src={sequinStar}
            alt=""
            sizes="(min-width: 640px) 128px, 56px"
            className="pointer-events-none absolute right-0 top-64 h-auto w-14 drop-shadow-[0_5px_8px_rgb(67_32_46/0.45)] sm:right-8 sm:top-36 sm:w-32"
          />
          <CutOutNote />
          <div className="mt-8">
            <SurpriseMe slugs={FILMS.map((f) => f.slug)} />
          </div>
        </div>
        {/* Sits on the gel: below the button on small screens, in the left margin on wide ones. */}
        <Image
          src={kitten}
          alt="A pink halftone kitten with its head tilted"
          preload
          sizes="(min-width: 1280px) 240px, (min-width: 1024px) 190px, 180px"
          className="pointer-events-none mx-auto mt-6 block h-auto w-44 drop-shadow-[0_8px_14px_rgb(67_32_46/0.45)] lg:absolute lg:bottom-5 lg:left-4 lg:m-0 lg:w-[190px] xl:left-9 xl:w-[235px]"
        />
      </section>
      <div aria-hidden="true" className="gel" />

      <div className="zebra under-gel space-y-4 p-4 sm:space-y-8 sm:p-8 lg:p-12">
        <section id="moods" aria-labelledby="moods-h" className="panel px-4 py-10">
          <div className="mx-auto max-w-6xl">
            <h2 id="moods-h">
              <span className="label text-xl">our top picks, pick a</span>
              <span className="display block text-6xl sm:text-8xl">Feeling</span>
            </h2>
            <p className="mt-2 font-serif text-xl italic">the best of each section, chosen by us</p>
            <div aria-hidden="true" className="mt-4 h-px bg-paper/60" />
            {/* The first film in each list is its top pick. */}
            <Desk
              items={LISTS.map((l) => {
                const top = filmsInList(l.slug)[0];
                return { slug: l.slug, name: l.name, note: l.note, film: top?.title, video: parseVideo(top?.url ?? ""), picture: PICTURES[l.slug] };
              })}
            />
          </div>
        </section>

        <section id="drop" aria-labelledby="drop-h" className="panel px-4 py-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative flex flex-wrap items-end justify-between gap-6">
              <Image src={silverStar} alt="" sizes="96px" className="pointer-events-none absolute top-20 right-0 h-auto w-16 rotate-12 sm:-top-4 sm:w-24" />
              <div>
                <p className="font-hand text-3xl">fresh every friday, 7pm dublin</p>
                <h2 id="drop-h">
                  <span className="label text-xl">this week&apos;s</span>
                  <span className="display block text-7xl sm:text-9xl">Drop</span>
                </h2>
                <p className="mt-2 font-serif text-xl italic">six lists, pin one down</p>
              </div>
              <div>
                <p className="mb-2 text-sm font-bold">next drop lands in</p>
                <Countdown />
              </div>
            </div>
            <ul className="relative mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 lg:grid-cols-3">
              {LISTS.map((l, i) => (
                <li key={l.slug}>
                  <PaperList slug={l.slug} name={l.name} tilt={TILTS[(i + 1) % 5]} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
