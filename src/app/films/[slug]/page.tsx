import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Barcode, PriceTag, Starburst, Torn } from "@/components/bits";
import { AddToList, ReviewForm, Stickers } from "@/components/FilmActions";
import { FilmCard } from "@/components/FilmCard";
import { OutOfStock } from "@/components/OutOfStock";
import { FILMS, getFilm, getMood, nextInMood } from "@/lib/films";

const SAMPLE_REVIEWS = [
  { user: "sample_user_1", text: "I have not stopped thinking about the gravy." },
  { user: "sample_user_2", text: "Watched it twice. Cried the second time for unrelated reasons." },
];

export function generateStaticParams() {
  return FILMS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/films/[slug]">): Promise<Metadata> {
  return { title: getFilm((await params).slug)?.title };
}

export default async function FilmPage({ params }: PageProps<"/films/[slug]">) {
  const film = getFilm((await params).slug);
  if (!film) notFound();
  const mood = getMood(film.mood)!;
  const next = nextInMood(film);

  return (
    <>
      <section className="bg-royal px-4 py-6 text-cream">
        <div className="mx-auto max-w-4xl">
          <Link href={`/moods/${mood.slug}`} className="inline-flex min-h-11 items-center font-vhs text-2xl uppercase text-acid underline-offset-4 hover:underline">
            ◀ {mood.name}
          </Link>
          {/* The real player arrives in stage 2. Nothing is ever layered over this box. */}
          <div className="mt-2 border-4 border-ink shadow-[8px_8px_0_#000]">
            <OutOfStock />
          </div>
          <h1 className="mt-6 font-shout text-[clamp(1.75rem,6vw,3rem)] uppercase leading-tight text-acid">{film.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-ink">
            <PriceTag>{film.runtimeMinutes} MIN</PriceTag>
            {film.isPlaceholder && <span className="border-2 border-ink bg-hotpink px-2 text-sm font-extrabold uppercase">Placeholder film</span>}
          </div>
          <p className="mt-3 text-lg">{film.blurb}</p>
        </div>
      </section>

      <Torn color="text-royal bg-acid" flip />
      <section aria-labelledby="stickers-h" className="bg-acid px-4 py-8">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 id="stickers-h" className="font-techno text-lg uppercase sm:text-2xl">How did that make you feel?</h2>
          <Stickers />
          <AddToList />
        </div>
      </section>

      <div className="checker" />
      <section aria-labelledby="reviews-h" className="bg-cream px-4 py-8">
        <div className="mx-auto max-w-2xl">
          <h2 id="reviews-h" className="font-shout text-3xl uppercase">Real* customers say</h2>
          <p className="text-sm">*Not yet. These two are samples.</p>
          <ul className="mb-8 mt-4 space-y-4">
            {SAMPLE_REVIEWS.map((r) => (
              <li key={r.user} className="border-[3px] border-ink bg-white p-4">
                <p className="text-base">{r.text}</p>
                <p className="mt-2 text-sm font-bold">@{r.user} <span className="ml-2 bg-ink px-2 text-xs uppercase text-cream">Sample review</span></p>
              </li>
            ))}
          </ul>
          <ReviewForm />
        </div>
      </section>

      {next && (
        <section aria-labelledby="next-h" className="bg-hotpink px-4 py-10">
          <div className="mx-auto max-w-md">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 id="next-h" className="font-shout text-3xl uppercase">But wait, there&apos;s more!</h2>
              <Starburst className="size-20 shrink-0 rotate-6 text-sm">NEXT UP</Starburst>
            </div>
            <p className="mb-4 font-extrabold uppercase">Next in {mood.name}</p>
            <FilmCard film={next} tilt="-rotate-2" />
            <div className="mt-8 text-center"><Barcode code={film.id} /></div>
          </div>
        </section>
      )}
    </>
  );
}
