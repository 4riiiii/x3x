import Image from "next/image";
import Link from "next/link";
import { Poster, Scene } from "@/components/art";
import { Barcode, Clip, Star, Tape } from "@/components/bits";
import { Countdown } from "@/components/Countdown";
import { CutOutNote } from "@/components/CutOutNote";
import { FilmCard } from "@/components/FilmCard";
import { SurpriseMe } from "@/components/SurpriseMe";
import { FILMS, getMood, MOODS } from "@/lib/films";
import { SITE_NAME } from "@/lib/site";
import leopard from "@/assets/leopard.webp";

// Stage 1 stand-ins; drops and picks come from the database later.
const DROP_THEME = "things that happen after dark";
const DROP = [2, 4, 6, 7, 9].map((i) => FILMS[i]);
const PICKS = [4, 0, 9, 6, 2, 8, 5, 1, 7, 3].map((i) => FILMS[i]);
const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1"];

export default function Home() {
  return (
    <>
      <div className="melt">
        <section className="paper-rose relative px-4 pt-4 text-center lg:pb-40">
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
            <Star pattern="leopard" className="absolute right-0 top-64 size-12 rotate-12 sm:right-12 sm:top-40 sm:size-24" />
            <CutOutNote />
            <div className="mt-8">
              <SurpriseMe slugs={FILMS.map((f) => f.slug)} />
            </div>
          </div>
          {/* Sits on the torn edge: below the button on small screens, in the left margin on wide ones. */}
          <Image
            src={leopard}
            alt="A roaring leopard"
            preload
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 230px, 240px"
            className="pointer-events-none mx-auto mt-6 block h-auto w-60 drop-shadow-[0_8px_14px_rgb(67_32_46/0.45)] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[230px] xl:left-6 xl:w-[300px]"
          />
        </section>
      </div>

      <div className="zebra under-melt space-y-4 p-4 sm:space-y-8 sm:p-8 lg:p-12">
        <section id="moods" aria-labelledby="moods-h" className="panel px-4 py-10">
          <div className="mx-auto max-w-6xl">
            <h2 id="moods-h">
              <span className="label text-xl">pick a</span>
              <span className="display block text-6xl sm:text-8xl">Feeling</span>
            </h2>
            <div aria-hidden="true" className="mt-4 h-px bg-paper/60" />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-5">
              {MOODS.map((m, i) => (
                <li key={m.slug} className={i === 4 ? "col-span-2 mx-auto w-1/2 lg:col-span-1 lg:w-auto" : ""}>
                  <Link href={`/moods/${m.slug}`} className={`group print lift relative block h-full p-2 pb-3 text-center ${TILTS[i]}`}>
                    <Clip className="-top-5 left-1/2 -translate-x-1/2" />
                    <Scene mood={m.slug} tone={i} className="aspect-[3/4] w-full" />
                    <span className="mt-2 block font-serif text-xl leading-tight group-hover:underline">{m.name}</span>
                    <span className="block font-hand text-xl leading-6 text-rose">{m.note}</span>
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
                <li key={f.id} className={i === 4 ? "col-span-2 mx-auto w-1/2 lg:col-span-1 lg:w-auto" : ""}>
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
