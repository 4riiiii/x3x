import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Barcode, Star, Tape, Torn } from "@/components/bits";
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
      <section className="paper-rose px-4 pb-10 pt-4">
        <div className="mx-auto max-w-4xl">
          <Link href={`/moods/${mood.slug}`} className="inline-flex min-h-11 items-center text-sm font-bold underline-offset-4 hover:underline">
            ← {mood.name.toLowerCase()}
          </Link>
          {/* The real player arrives in stage 2. Nothing is ever layered over this box. */}
          <div className="print mt-2 p-2 sm:p-3">
            <OutOfStock />
          </div>
          <h1 className="display mt-8 text-[clamp(2.25rem,8vw,4.5rem)]">{film.title}</h1>
          <p className="mt-4 flex flex-wrap items-center gap-2">
            <span className="label">{film.runtimeMinutes} min</span>
            {film.isPlaceholder && <span className="label">placeholder film</span>}
          </p>
          <p className="mt-3 max-w-xl text-lg">{film.blurb}</p>
        </div>
      </section>

      <Torn color="paper-rose text-blush" />
      <section aria-labelledby="stickers-h" className="paper-blush px-4 py-10">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 id="stickers-h" className="font-serif text-3xl italic">how did that make you feel?</h2>
          <Stickers />
          <AddToList />
        </div>
      </section>

      <Torn color="bg-blush text-paper" />
      <section aria-labelledby="reviews-h" className="paper-cream px-4 py-10">
        <div className="mx-auto max-w-2xl">
          <h2 id="reviews-h">
            <span className="label text-lg">one line</span>
            <span className="display block text-5xl">Reviews</span>
          </h2>
          <p className="mt-2 text-sm">These two are samples. Real ones arrive with sign-in.</p>
          <ul className="mb-8 mt-6 space-y-6">
            {SAMPLE_REVIEWS.map((r, i) => (
              <li key={r.user} className={`print relative p-5 ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
                <Tape className="-top-3 left-6 -rotate-3" />
                <p>{r.text}</p>
                <p className="mt-2 text-sm"><span className="font-hand text-xl text-rose">@{r.user}</span> <span className="ml-2 text-xs font-bold uppercase tracking-widest">Sample review</span></p>
              </li>
            ))}
          </ul>
          <ReviewForm />
        </div>
      </section>

      {next && (
        <>
          <Torn color="bg-paper text-blush" />
          <section aria-labelledby="next-h" className="paper-blush px-4 py-10">
            <div className="relative mx-auto max-w-sm">
              <Star pattern="leopard" className="absolute -top-2 right-0 size-14 rotate-12" />
              <p className="font-hand text-3xl">one more?</p>
              <h2 id="next-h" className="mb-8 mt-1 pr-16 font-serif text-3xl italic">next in {mood.name.toLowerCase()}</h2>
              <FilmCard film={next} tilt="-rotate-1" />
              <div className="mt-8 text-center"><Barcode code={film.id} /></div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
