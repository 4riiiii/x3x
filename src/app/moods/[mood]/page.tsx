import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChestDive } from "@/components/ChestDive";
import { StickerBand, StickerMargin } from "@/components/Stickers";
import { filmsInList, getList, LISTS } from "@/lib/lists";
import { PICTURES } from "@/lib/pictures";
import { parseVideo } from "@/lib/video";

export function generateStaticParams() {
  return LISTS.map((l) => ({ mood: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/moods/[mood]">): Promise<Metadata> {
  return { title: getList((await params).mood)?.name };
}

export default async function ListPage({ params }: PageProps<"/moods/[mood]">) {
  const list = getList((await params).mood);
  if (!list) notFound();
  const films = filmsInList(list.slug);
  const picture = PICTURES[list.slug];
  const dive = list.slug === "freak-me-out";
  const peek = list.slug === "make-me-laugh";

  return (
    <div className={`theme theme-${list.slug} px-4 py-10`}>
      {dive && (
        <>
          <div aria-hidden="true" className="eye-wall" />
          <ChestDive />
        </>
      )}
      <div className={dive ? "dive-after" : peek ? "relative" : ""}>
        {peek && (
          <>
            <StickerMargin side="left" stickers={[["haha", 3, 0.15, 11, -12], ["party", 17, 0.8, 8, 9], ["hmm", 33, 0.25, 7, -6], ["love", 47, 0.7, 10, 14], ["grin", 64, 0.05, 9, -15], ["sob", 80, 0.65, 7, 7]]} />
            <StickerMargin side="right" stickers={[["stars", 5, 0.6, 10, 11], ["tongue", 20, 0.1, 7, -10], ["unicorn", 35, 0.55, 13, 6], ["blush", 55, 0.05, 8, -13], ["happy", 68, 0.75, 9, 10], ["eyes", 83, 0.2, 7, -8]]} />
          </>
        )}
        {peek && <StickerBand stickers={[["shy", 5.5, -14, 0.4], ["oh", 4.5, 8, -0.5], ["yawn", 5, -5, 0.3]]} />}
        <header className="theme-card mx-auto max-w-2xl p-6 text-center">
          {picture && !dive && !peek && <Image src={picture} alt="" sizes="220px" preload className="mx-auto mb-4 h-auto w-44 -rotate-2 border-8 border-[#fffdfb] shadow-lg sm:w-56" />}
          <p className="font-hand text-3xl">{list.note}</p>
          <h1 className="display mt-2 text-[clamp(3rem,14vw,7rem)]">{list.name}</h1>
          <p className="mt-3">{list.pitch}</p>
        </header>

        {peek && <StickerBand small stickers={[["haha", 6.5, -12, 0.3], ["party", 5, 10, -0.5], ["stars", 6, -6, 0.6], ["love", 6, 13, -0.2]]} />}

        <section aria-label={`${list.name} films`} className="mx-auto mt-8 max-w-2xl space-y-8">
          {films.map((f) => {
            const video = parseVideo(f.url);
            return (
              <article key={f.url} className="theme-card p-3 sm:p-5">
                <h2 className="font-serif text-2xl">{f.title}</h2>
                <p className="text-sm">on YouTube, from {f.channel}</p>
                {video?.type === "youtube" && (
                  <div className="has-video mt-3">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                      title={f.title}
                      allow="encrypted-media; picture-in-picture; fullscreen"
                      referrerPolicy="strict-origin-when-cross-origin"
                      loading="lazy"
                      className="aspect-video min-h-[200px] w-full border-0 bg-black"
                    />
                  </div>
                )}
              </article>
            );
          })}
          {!films.length && <p className="theme-card p-6 text-center font-hand text-3xl">nothing on this list yet, check back soon</p>}
        </section>

        {peek && <StickerBand small stickers={[["grin", 6, -15, -0.4], ["unicorn", 8.5, 7, 0.2], ["tongue", 5, 12, 0.6]]} />}

        <nav aria-label="Other lists" className="theme-card mx-auto mt-8 max-w-2xl p-6 text-center">
          <h2 className="font-hand text-3xl">or feel something else</h2>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {LISTS.filter((l) => l.slug !== list.slug).map((l) => (
              <li key={l.slug}>
                <Link href={`/moods/${l.slug}`} className="button">{l.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {peek && <StickerBand small stickers={[["happy", 6, 9, 0.2], ["blush", 5.5, -11, -0.4], ["sob", 4.5, 6, 0.5], ["hmm", 5, -7, -0.2]]} />}
      </div>
    </div>
  );
}
