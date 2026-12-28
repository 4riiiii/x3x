import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import peekBottom from "@/assets/peek-bottom.webp";
import peekTop from "@/assets/peek-top.webp";
import { notFound } from "next/navigation";
import { ChestDive } from "@/components/ChestDive";
import { Floaters } from "@/components/Floaters";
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
      {/* The faces sit above and below the page, never over a video. */}
      {peek && <Image src={peekTop} alt="" preload sizes="(min-width: 768px) 608px, 100vw" className="peek peek-top" />}
      <div className={dive ? "dive-after" : peek ? "relative" : ""}>
        {peek && (
          <>
            <Floaters side="left" names={["haha", "party", "hmm", "love", "grin"]} />
            <Floaters side="right" names={["stars", "tongue", "unicorn", "blush", "happy"]} />
          </>
        )}
        <header className="theme-card mx-auto max-w-2xl p-6 text-center">
          {picture && !dive && !peek && <Image src={picture} alt="" sizes="220px" preload className="mx-auto mb-4 h-auto w-44 -rotate-2 border-8 border-[#fffdfb] shadow-lg sm:w-56" />}
          <p className="font-hand text-3xl">{list.note}</p>
          <h1 className="display mt-2 text-[clamp(3rem,14vw,7rem)]">{list.name}</h1>
          <p className="mt-3">{list.pitch}</p>
        </header>

        {peek && <Floaters names={["haha", "party", "stars", "love"]} />}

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

        {peek && <Floaters names={["grin", "unicorn", "tongue"]} />}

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
        {peek && (
          <label className="hold button mx-auto mt-6">
            <input type="checkbox" className="sr-only" />
            <span />
          </label>
        )}
      </div>
      {peek && <Image src={peekBottom} alt="Doodled faces crowding round and laughing" sizes="(min-width: 768px) 608px, 100vw" className="peek peek-bottom" />}
    </div>
  );
}
