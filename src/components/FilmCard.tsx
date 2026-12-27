import Link from "next/link";
import { getMood, type Film } from "@/lib/films";
import { Poster } from "./art";

export function FilmCard({ film, tilt = "" }: { film: Film; tilt?: string }) {
  return (
    <Link href={`/films/${film.slug}`} className={`group sticker flex h-full flex-col bg-cream ${tilt}`}>
      <span className="relative block border-b-[3px] border-ink">
        <Poster film={film} className="aspect-video w-full" />
        <span className="absolute bottom-2 right-2 border-2 border-ink bg-ink px-2 font-vhs text-xl leading-6 text-cream">{film.runtimeMinutes} MIN</span>
        {film.isPlaceholder && (
          <span className="absolute left-2 top-2 -rotate-3 border-2 border-ink bg-acid px-2 text-xs font-extrabold uppercase">Placeholder</span>
        )}
      </span>
      <span className="flex flex-1 flex-col gap-1 p-3">
        <span className="font-extrabold leading-snug group-hover:underline">{film.title}</span>
        <span className="text-sm">{film.blurb}</span>
        <span className="mt-auto pt-2 font-vhs text-lg uppercase">{getMood(film.mood)?.name}</span>
      </span>
    </Link>
  );
}
