"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type PointerEvent } from "react";
import type { ListFilm } from "@/lib/lists";
import { reviews, votes } from "@/lib/saved";
import { parseVideo } from "@/lib/video";

/** How far the film has to travel before letting go counts. */
const SWIPE = 90;
const empty = () => "{}";
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One film to swipe on, a place to say what you thought of it, and the rest of the list. */
export function Shelf({ films }: { films: ListFilm[] }) {
  const [playing, setPlaying] = useState(0);
  const player = useRef<HTMLDivElement>(null);
  const liked = votes.parse(useSyncExternalStore(votes.subscribe, votes.read, empty));
  const written = reviews.parse(useSyncExternalStore(reviews.subscribe, reviews.read, empty));
  const film = films[playing];

  function play(i: number) {
    setPlaying(i);
    player.current?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "center" });
  }

  return (
    <>
      <div ref={player}>
        <SwipeCard
          film={film}
          vote={liked[film.url]}
          onVote={(v) => votes.set(film.url, v)}
          onNext={films.length > 1 ? () => setPlaying((playing + 1) % films.length) : undefined}
        />
      </div>

      <Review key={film.url} film={film} saved={written[film.url]} />

      {films.length > 1 && (
        <div className="theme-card p-3 sm:p-5">
          <h2 className="text-center font-hand text-3xl">more like this</h2>
          <ul className="mt-3 divide-y divide-current/30">
            {films.map((f, i) => (
              <li key={f.url}>
                <button type="button" onClick={() => play(i)} aria-current={i === playing} className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 py-2 text-left">
                  <span>
                    <span className="block font-serif text-lg leading-tight">{f.title}</span>
                    <span className="block text-xs">
                      {f.minutes} min · {f.channel}
                      {i === playing && " · playing above"}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-bold">
                    {liked[f.url] === 1 && "♥ liked"}
                    {liked[f.url] === -1 && "✕ nope"}
                    {written[f.url] && (liked[f.url] ? " · reviewed" : "reviewed")}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

/**
 * The whole film card moves with a swipe. The drag starts on the strip under the video,
 * because nothing may sit on top of YouTube's player and it keeps its own touches.
 */
function SwipeCard({ film, vote, onVote, onNext }: { film: ListFilm; vote?: 1 | -1; onVote: (v: 1 | -1) => void; onNext?: () => void }) {
  const [drag, setDrag] = useState(0);
  const [leaving, setLeaving] = useState<0 | 1 | -1>(0);
  const start = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const video = parseVideo(film.url);

  function decide(v: 1 | -1) {
    if (leaving) return;
    onVote(v);
    setDrag(0);
    if (!onNext) return;
    if (calm()) return onNext();
    setLeaving(v);
    setTimeout(() => {
      onNext();
      setLeaving(0);
    }, 350);
  }

  // Two fingers sideways on a trackpad counts too, without the browser going "back".
  const latest = useRef(decide);
  useEffect(() => {
    latest.current = decide;
  });
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    let total = 0;
    let quietUntil = 0;
    function wheel(e: WheelEvent) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (e.timeStamp < quietUntil) {
        quietUntil = e.timeStamp + 250; // still the same flick
        return;
      }
      total += e.deltaX;
      if (Math.abs(total) > 120) {
        latest.current(total < 0 ? 1 : -1);
        total = 0;
        quietUntil = e.timeStamp + 600;
      }
    }
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);

  function down(e: PointerEvent<HTMLDivElement>) {
    if ((e.target as Element).closest("button")) return;
    start.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent) {
    if (start.current !== null) setDrag(e.clientX - start.current);
  }
  function up() {
    if (start.current === null) return;
    start.current = null;
    if (Math.abs(drag) >= SWIPE) decide(drag > 0 ? 1 : -1);
    else setDrag(0);
  }

  const x = leaving ? `${leaving * 120}%` : `${drag}px`;
  const choice = "min-h-12 cursor-pointer rounded-full border border-current px-5 font-bold aria-pressed:bg-[var(--card-ink,var(--color-ink))] aria-pressed:text-[var(--card,#fff)]";

  return (
    <article
      style={{ transform: `translateX(${x}) rotate(${leaving ? leaving * 12 : drag / 30}deg)`, opacity: leaving ? 0 : 1 }}
      className={`theme-card p-3 sm:p-5 ${drag ? "" : "transition-[transform,opacity] duration-300 motion-reduce:transition-none"}`}
    >
      <h2 className="font-serif text-2xl">{film.title}</h2>
      <p className="text-sm">{film.minutes} min · on YouTube, from {film.channel}</p>
      {video?.type === "youtube" && (
        <div className="has-video mt-3">
          <iframe
            key={video.id}
            src={`https://www.youtube-nocookie.com/embed/${video.id}`}
            title={film.title}
            allow="encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video min-h-[200px] w-full border-0 bg-black"
          />
        </div>
      )}
      <div
        ref={strip}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => {
          start.current = null;
          setDrag(0);
        }}
        className="mt-3 flex cursor-grab touch-pan-y items-center justify-between gap-2 rounded-full border border-dashed border-current p-1 select-none"
      >
        <button type="button" aria-pressed={vote === -1} aria-label={`Didn't like ${film.title}`} onClick={() => decide(-1)} className={choice}>
          ✕ nope
        </button>
        <span aria-hidden="true" className="text-center font-hand text-xl leading-none">
          {drag >= SWIPE ? "let go: liked!" : drag <= -SWIPE ? "let go: nope" : "← swipe me →"}
        </span>
        <button type="button" aria-pressed={vote === 1} aria-label={`Liked ${film.title}`} onClick={() => decide(1)} className={choice}>
          ♥ liked
        </button>
      </div>
      <p className="mt-2 text-center text-xs">
        {vote === 1 ? "You liked this. " : vote === -1 ? "You said nope. " : ""}
        Everyone&apos;s ♥ and ✕ totals appear once the database is connected.
      </p>
    </article>
  );
}

/** One short review per film, kept on this device for now. It can be changed or deleted. */
function Review({ film, saved }: { film: ListFilm; saved?: string }) {
  const [text, setText] = useState("");
  const [editing, setEditing] = useState(false);

  function post(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    reviews.set(film.url, text.trim());
    setEditing(false);
  }

  return (
    <section aria-label={`Reviews of ${film.title}`} className="theme-card p-3 sm:p-5">
      <h2 className="font-hand text-3xl">reviews of {film.title}</h2>
      {saved && !editing ? (
        <div className="mt-3 rounded-xl border border-current p-4">
          <p className="break-words">{saved}</p>
          <p className="mt-1 text-xs font-bold tracking-widest uppercase">your review</p>
          <div className="mt-3 flex gap-3">
            <button type="button" className="button" onClick={() => { setText(saved); setEditing(true); }}>edit</button>
            <button type="button" className="button" onClick={() => { reviews.set(film.url, undefined); setText(""); }}>delete</button>
          </div>
        </div>
      ) : (
        <form onSubmit={post} className="mt-2">
          <label htmlFor="film-review" className="block text-sm font-bold">Your one-line review</label>
          <input
            id="film-review"
            value={text}
            maxLength={140}
            required
            autoComplete="off"
            onChange={(e) => setText(e.target.value)}
            className="mt-1 min-h-12 w-full rounded-lg border border-current bg-transparent px-3 text-base"
          />
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="text-sm tabular-nums">{140 - text.length} characters left</span>
            <button type="submit" className="button">post it</button>
          </div>
        </form>
      )}
      <p className="mt-3 text-xs">Only you can see this for now. Other people&apos;s reviews arrive with the database and sign-in.</p>
    </section>
  );
}
