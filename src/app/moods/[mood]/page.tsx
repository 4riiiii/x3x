import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, Torn } from "@/components/bits";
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

  return (
    <>
      <section className="paper-rose px-4 pb-10 pt-10 text-center">
        <div className="relative mx-auto max-w-4xl">
          <p className="font-hand text-3xl">{mood.note}</p>
          <h1 className="display mt-2 text-[clamp(3.5rem,17vw,9rem)]">{mood.name}</h1>
          <p className="mt-4"><span className="label">{mood.pitch}</span></p>
          <p className="mt-4 text-sm">{films.length} films on the shelf</p>
          <Star className="absolute -top-4 right-2 size-10 rotate-12 sm:size-20" />
        </div>
      </section>
      <Torn color="paper-rose text-paper" />
      <section aria-label={`${mood.name} films`} className="paper-cream px-4 py-10">
        <ul className="mx-auto grid max-w-3xl gap-10 sm:grid-cols-2">
          {films.map((f, i) => (
            <li key={f.id}><FilmCard film={f} tilt={i % 2 ? "rotate-1" : "-rotate-1"} /></li>
          ))}
        </ul>
      </section>
      <Torn color="bg-paper text-blush" />
      <nav aria-label="Other moods" className="paper-blush px-4 py-10 text-center">
        <h2 className="font-hand text-3xl">or feel something else</h2>
        <ul className="mt-4 flex flex-wrap justify-center gap-3">
          {MOODS.filter((m) => m.slug !== mood.slug).map((m) => (
            <li key={m.slug}>
              <Link href={`/moods/${m.slug}`} className="button">{m.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
