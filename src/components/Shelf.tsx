"use client";

import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import type { ListFilm } from "@/lib/lists";
import { parseVideo } from "@/lib/video";
import { onVotes, parseVotes, readVotes, setVote } from "@/lib/votes";

/** How far a row has to travel before letting go counts. */
const SWIPE = 80;

/** One player, and under it the rest of the list: swipe right if you liked it, left if you didn't. */
export function Shelf({ films }: { films: ListFilm[] }) {
  const [playing, setPlaying] = useState(0);
  const player = useRef<HTMLElement>(null);
  const votes = parseVotes(useSyncExternalStore(onVotes, readVotes, () => "{}"));
  const film = films[playing];
  const video = parseVideo(film.url);

  function play(i: number) {
    setPlaying(i);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    player.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
  }

  return (
    <>
      <article ref={player} className="theme-card p-3 sm:p-5">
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
      </article>

      {films.length > 1 && (
        <div className="theme-card p-3 sm:p-5">
          <h2 className="text-center font-hand text-3xl">more like this</h2>
          <p className="text-center text-sm">Swipe right if you liked it, left if you didn&apos;t. Saved on this device only.</p>
          <ul className="mt-4 space-y-3">
            {films.map((f, i) => (
              <li key={f.url}>
                <Row film={f} playing={i === playing} vote={votes[f.url]} onPlay={() => play(i)} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

function Row({ film, playing, vote, onPlay }: { film: ListFilm; playing: boolean; vote?: 1 | -1; onPlay: () => void }) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const [drag, setDrag] = useState(0);

  function down(e: PointerEvent<HTMLDivElement>) {
    if ((e.target as Element).closest("button")) return;
    start.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent) {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    if (Math.abs(dx) > Math.abs(e.clientY - start.current.y)) setDrag(Math.max(-140, Math.min(140, dx)));
  }
  function up() {
    if (start.current && Math.abs(drag) >= SWIPE) setVote(film.url, drag > 0 ? 1 : -1);
    cancel();
  }
  function cancel() {
    start.current = null;
    setDrag(0);
  }

  const toggle = (v: 1 | -1) => setVote(film.url, vote === v ? undefined : v);
  const choice = "min-h-11 cursor-pointer rounded-full border border-current px-4 text-sm font-bold aria-pressed:bg-[var(--card-ink,var(--color-ink))] aria-pressed:text-[var(--card,#fff)]";

  return (
    <div className="relative overflow-hidden rounded-xl">
      {/* What the row will count as, showing in the gap it leaves behind. */}
      <p aria-hidden="true" className={`absolute inset-0 flex items-center px-4 font-hand text-3xl ${drag > 0 ? "justify-start" : "justify-end"}`}>
        {drag > 0 ? "liked it ♥" : drag < 0 ? "nope ✕" : ""}
      </p>
      <div
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={cancel}
        style={{ transform: `translateX(${drag}px) rotate(${drag / 40}deg)` }}
        className={`relative cursor-grab touch-pan-y rounded-xl border border-current bg-[var(--card,#fffdfb)] p-3 select-none ${drag ? "" : "transition-transform motion-reduce:transition-none"}`}
      >
        <p className="font-serif text-lg leading-tight">
          {vote === 1 && "♥ "}
          {vote === -1 && "✕ "}
          {film.title}
        </p>
        <p className="text-xs">
          {film.minutes} min · {film.channel}
          {playing && " · in the player"}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <button type="button" className={choice} aria-pressed={vote === -1} aria-label={`Didn't like ${film.title}`} onClick={() => toggle(-1)}>
            ✕ nope
          </button>
          <button type="button" className={choice} aria-label={`Watch ${film.title}`} onClick={onPlay}>
            ▶ watch
          </button>
          <button type="button" className={choice} aria-pressed={vote === 1} aria-label={`Liked ${film.title}`} onClick={() => toggle(1)}>
            ♥ liked
          </button>
        </div>
      </div>
    </div>
  );
}
