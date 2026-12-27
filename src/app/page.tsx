import Image from "next/image";
import Link from "next/link";
import { Poster } from "@/components/art";
import { Barcode, Star, Tape } from "@/components/bits";
import { Countdown } from "@/components/Countdown";
import { CutOutNote } from "@/components/CutOutNote";
import { FilmCard } from "@/components/FilmCard";
import { SurpriseMe } from "@/components/SurpriseMe";
import { FILMS, getMood, MOODS } from "@/lib/films";
import { SITE_NAME } from "@/lib/site";
import kitten from "@/assets/kitten.webp";
import sequinStar from "@/assets/sequin-star.webp";
import handset from "@/assets/handset.webp";
import bow from "@/assets/marks/bow.webp";
import heart from "@/assets/marks/heart.webp";
import star from "@/assets/marks/star.webp";

// Stage 1 stand-ins; drops and picks come from the database later.
const DROP_THEME = "things that happen after dark";
const DROP = [2, 4, 6, 7, 9].map((i) => FILMS[i]);
const PICKS = [4, 0, 9, 6, 2, 8, 5, 1, 7, 3].map((i) => FILMS[i]);
const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1"];

// What's drawn on the bottom edge of each mood's polaroid.
const STAR = { src: star, place: "right-[7%] bottom-[4%] w-[17%]" };
const HEART = { src: heart, place: "right-[7%] bottom-[4%] w-[17%]" };
const BOW = { src: bow, place: "left-1/2 bottom-[2.5%] w-[36%] -translate-x-1/2" };
const MARKS = [STAR, HEART, BOW, STAR, HEART];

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
              <span className="label text-xl">pick a</span>
              <span className="display block text-6xl sm:text-8xl">Feeling</span>
            </h2>
            <div aria-hidden="true" className="mt-4 h-px bg-paper/60" />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-5">
              {MOODS.map((m, i) => (
                <li key={m.slug} className={i === 4 ? "col-span-2 mx-auto w-1/2 lg:col-span-1 lg:w-full" : ""}>
                  <Link href={`/moods/${m.slug}`} className={`group polaroid lift relative block ${TILTS[i]}`}>
                    <span className="polaroid-window">
                      <span className="font-serif text-2xl leading-tight group-hover:underline xl:text-3xl">{m.name}</span>
                      <span className="font-hand text-xl leading-6 text-blush">{m.note}</span>
                    </span>
                    <Image src={MARKS[i].src} alt="" sizes="120px" className={`absolute h-auto ${MARKS[i].place}`} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="drop" aria-labelledby="drop-h" className="panel px-4 py-10">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-hand text-3xl">fresh every friday, 7pm dublin</p>
                <h2 id="drop-h">
                  <span className="label text-xl">this week&apos;s</span>
                  <span className="display block text-7xl sm:text-9xl">Drop</span>
                </h2>
                <p className="mt-2 font-serif text-xl italic">{DROP_THEME}</p>
              </div>
              <div>
                <p className="mb-2 text-sm font-bold">next drop lands in</p>
                <Countdown />
              </div>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-5">
              {DROP.map((f, i) => (
                <li key={f.id} className={i === 4 ? "col-span-2 mx-auto w-1/2 lg:col-span-1 lg:w-full" : ""}>
                  <FilmCard film={f} tilt={TILTS[(i + 1) % 5]} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="leaderboard" aria-labelledby="board-h" className="panel px-4 py-10">
          <div className="relative mx-auto max-w-3xl">
            <Tape className="-top-2 right-4 rotate-6" />
            <Star pattern="zebra" className="absolute right-2 top-8 size-14 rotate-12 sm:size-20" />
            <h2 id="board-h">
              <span className="label text-xl">our picks</span>
              <span className="display block text-5xl sm:text-7xl">This week</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm">Hand-picked by us. Not a popularity chart: the viewer top 10 appears once enough films have been watched here.</p>
            <ol className="mt-6 border-t border-paper">
              {PICKS.map((f, i) => (
                <li key={f.id} className="border-b border-paper/40">
                  <Link href={`/films/${f.slug}`} className="group flex min-h-20 items-center gap-3 py-2">
                    <span className="w-10 shrink-0 text-center font-serif text-3xl italic text-blush">{i + 1}</span>
                    <Poster film={f} className="aspect-[4/3] w-20 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-lg leading-tight group-hover:underline">{f.title}</span>
                      <span className="block text-xs">{getMood(f.mood)?.name.toLowerCase()} · {f.runtimeMinutes} min</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className="mt-6 text-center"><Barcode code="picks" /></div>
          </div>
        </section>
      </div>
    </>
  );
}
