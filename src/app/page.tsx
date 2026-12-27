import Link from "next/link";
import { MoodArt, Poster } from "@/components/art";
import { Barcode, PriceTag, Starburst, Torn } from "@/components/bits";
import { Countdown } from "@/components/Countdown";
import { FilmCard } from "@/components/FilmCard";
import { SurpriseMe } from "@/components/SurpriseMe";
import { FILMS, getMood, MOODS } from "@/lib/films";

// Stage 1 stand-ins; drops and picks come from the database later.
const DROP_THEME = "Things That Happen After Dark";
const DROP = [2, 4, 6, 7, 9].map((i) => FILMS[i]);
const PICKS = [4, 0, 9, 6, 2, 8, 5, 1, 7, 3].map((i) => FILMS[i]);

export default function Home() {
  return (
    <>
      <section className="bg-royal px-4 pb-10 pt-8 text-center text-cream">
        <div className="mx-auto max-w-4xl">
          <p className="-rotate-3 font-script text-3xl text-acid sm:text-4xl">As seen on your sofa!</p>
          <h1 className="outline-title mt-3 font-shout text-[clamp(2.4rem,11vw,6rem)] uppercase leading-[1.05] text-acid">
            What are you in the mood for?
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-ink">
            <Starburst className="size-36 -rotate-6 text-sm" color="bg-hotpink">WAS: 2 HRS SCROLLING</Starburst>
            <div className="order-first w-full sm:order-none sm:w-auto">
              <SurpriseMe slugs={FILMS.map((f) => f.slug)} />
            </div>
            <Starburst className="size-36 rotate-6 text-lg">NOW: 9 MINS!</Starburst>
          </div>
          <p className="mx-auto mt-6 max-w-md text-lg">Pick a mood. Watch a great short right here. Tell us about it in one line.</p>
        </div>
      </section>

      <Torn color="text-royal bg-bluesky" flip />
      <section id="moods" aria-labelledby="moods-h" className="bg-sky-clouds px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <h2 id="moods-h" className="font-techno text-xl uppercase sm:text-3xl">Today&apos;s feelings on sale</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {MOODS.map((m, i) => (
              <li key={m.slug} className={i < 2 ? "lg:col-span-3" : i === 4 ? "sm:col-span-2 lg:col-span-2" : "lg:col-span-2"}>
                <Link href={`/moods/${m.slug}`} className={`group sticker flex h-full flex-col p-4 text-center ${m.bg} ${m.bg === "bg-royal" ? "text-cream" : "text-ink"} ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
                  <span className="self-center border-2 border-ink bg-cream px-2 font-vhs text-lg text-ink">{m.claim}</span>
                  <MoodArt mood={m.slug} className="wobble mx-auto my-3 h-36 w-full" />
                  <span className="font-shout text-3xl uppercase leading-tight">{m.name}</span>
                  <span className="mt-2">{m.pitch}</span>
                  <span className="mt-auto pt-4">
                    <PriceTag className="bg-ink text-acid">{m.cta} ▶</PriceTag>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="drop" aria-labelledby="drop-h" className="bg-hotpink px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="-rotate-3 font-script text-3xl">Fresh every Friday, 7pm Dublin</p>
              <h2 id="drop-h" className="mt-1 font-shout text-4xl uppercase sm:text-5xl">This week&apos;s drop</h2>
              <p className="mt-2 inline-block bg-ink px-3 py-1 font-techno text-sm uppercase text-cream">Theme: {DROP_THEME}</p>
            </div>
            <div>
              <p className="mb-2 font-extrabold uppercase">Next drop lands in</p>
              <Countdown />
            </div>
          </div>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {DROP.map((f, i) => (
              <li key={f.id}><FilmCard film={f} tilt={i % 2 ? "rotate-2" : "-rotate-2"} /></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="checker" />
      <section id="leaderboard" aria-labelledby="board-h" className="bg-cream px-4 py-10">
        <div className="mx-auto max-w-3xl">
          <h2 id="board-h" className="font-shout text-4xl uppercase sm:text-5xl">Our picks this week</h2>
          <p className="mt-2">Hand-picked by us. Not a popularity chart: the viewer Top 10 appears once enough films have been watched here.</p>
          <ol className="mt-6 space-y-3">
            {PICKS.map((f, i) => (
              <li key={f.id}>
                <Link href={`/films/${f.slug}`} className="group sticker flex min-h-20 items-center gap-3 bg-white p-2">
                  <Starburst className="size-14 shrink-0 text-xl" color={i < 3 ? "bg-acid" : "bg-bluesky"}>{i + 1}</Starburst>
                  <Poster film={f} className="hidden aspect-video w-28 shrink-0 border-2 border-ink sm:block" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-extrabold group-hover:underline">{f.title}</span>
                    <span className="block font-vhs text-lg uppercase">{getMood(f.mood)?.name} · {f.runtimeMinutes} min</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-6 text-center"><Barcode code="picks" /></div>
        </div>
      </section>
    </>
  );
}
