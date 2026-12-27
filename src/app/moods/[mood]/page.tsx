import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MoodArt } from "@/components/art";
import { Starburst, Torn } from "@/components/bits";
import { FilmCard } from "@/components/FilmCard";
import { filmsInMood, getMood, MOODS } from "@/lib/films";

export function generateStaticParams() {
  return MOODS.map((m) => ({ mood: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/moods/[mood]">): Promise<Metadata> {
  return { title: getMood((await params).mood)?.name };
}

export default async function MoodPage({ params }: PageProps<"/moods/[mood]">) {
  const mood = getMood((await params).mood);
  if (!mood) notFound();
  const films = filmsInMood(mood.slug);
  const onRoyal = mood.bg === "bg-royal";

  return (
    <>
      <section className={`px-4 pb-8 pt-8 text-center ${mood.bg} ${onRoyal ? "text-cream" : "text-ink"}`}>
        <div className="mx-auto max-w-4xl">
          <p className="inline-block -rotate-2 border-2 border-ink bg-cream px-3 font-vhs text-2xl text-ink">{mood.claim}</p>
          <div className="relative mx-auto mt-4 max-w-xs">
            <MoodArt mood={mood.slug} className="wobble h-44 w-full" />
            <Starburst className="absolute -right-2 -top-2 size-24 rotate-6 text-sm text-ink">{films.length} IN STOCK</Starburst>
          </div>
          <h1 className="mt-4 font-shout text-[clamp(2.75rem,12vw,6rem)] uppercase leading-none">{mood.name}</h1>
          <p className="mt-3 text-lg font-bold">{mood.pitch}</p>
        </div>
      </section>
      <div className="checker" />
      <section aria-label={`${mood.name} films`} className="bg-cream px-4 py-10">
        <ul className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
          {films.map((f, i) => (
            <li key={f.id}><FilmCard film={f} tilt={i % 2 ? "rotate-2" : "-rotate-2"} /></li>
          ))}
        </ul>
      </section>
      <Torn color="text-cream bg-royal" flip />
      <nav aria-label="Other moods" className="bg-royal px-4 py-10 text-center">
        <h2 className="font-techno text-lg uppercase text-cream">Wrong aisle? Try another feeling</h2>
        <ul className="mt-5 flex flex-wrap justify-center gap-4">
          {MOODS.filter((m) => m.slug !== mood.slug).map((m, i) => (
            <li key={m.slug}>
              <Link href={`/moods/${m.slug}`} className={`sticker flex min-h-11 items-center bg-acid px-4 font-extrabold uppercase ${i % 2 ? "rotate-3" : "-rotate-3"}`}>
                {m.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
