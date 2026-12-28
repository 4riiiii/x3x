import Image from "next/image";
import Link from "next/link";
import paper from "@/assets/paper.webp";
import { filmsInList, type ListSlug } from "@/lib/lists";

/** One list, written on a sheet of squared paper held by a bulldog clip. */
export function PaperList({ slug, name, tilt = "" }: { slug: ListSlug; name: string; tilt?: string }) {
  const films = filmsInList(slug);
  return (
    <Link href={`/moods/${slug}`} className={`@container relative block text-ink transition-transform hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none ${tilt}`}>
      <Image src={paper} alt="" sizes="(min-width: 1024px) 280px, 45vw" className="h-auto w-full drop-shadow-[0_10px_14px_rgb(0_0_0/0.45)]" />
      <span className="absolute inset-x-0 top-[23%] bottom-[6%] flex flex-col pr-[7%] pl-[17%]">
        <span className="font-hand text-[13cqw] leading-none font-bold">{name.toLowerCase()}</span>
        <span className="mt-[5cqw] flex flex-col gap-[3cqw] font-hand text-[9cqw] leading-tight">
          {films.length ? films.slice(0, 3).map((f, i) => <span key={f.url}>{i + 1}. {f.title}</span>) : <span>nothing written yet</span>}
          {films.length > 3 && <span>+ {films.length - 3} more</span>}
        </span>
        <span className="mt-auto self-end text-[max(5cqw,0.7rem)] font-bold underline">open list</span>
      </span>
    </Link>
  );
}
