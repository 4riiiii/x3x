import Link from "next/link";
import { getMood, type Film } from "@/lib/films";
import { Poster } from "./art";
import { Tape } from "./bits";

export function FilmCard({ film, tilt = "" }: { film: Film; tilt?: string }) {
  return (
    <Link href={`/films/${film.slug}`} className={`group print lift relative flex h-full flex-col p-2 pb-4 ${tilt}`}>
      <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
      <Poster film={film} className="aspect-[4/3] w-full" />
      <span className="flex flex-1 flex-col px-1 pt-3">
        <span className="font-serif text-lg leading-tight group-hover:underline">{film.title}</span>
        <span className="mt-1 text-sm">{film.blurb}</span>
        <span className="mt-auto flex flex-wrap items-baseline justify-between gap-x-2 pt-3">
          <span className="font-hand text-xl text-rose">{getMood(film.mood)?.name.toLowerCase()}</span>
          <span className="text-xs font-bold">{film.runtimeMinutes} min</span>
        </span>
        {film.isPlaceholder && <span className="mt-1 text-xs font-bold uppercase tracking-widest">Placeholder</span>}
      </span>
    </Link>
  );
}
