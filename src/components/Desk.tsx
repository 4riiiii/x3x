"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import computer from "@/assets/computer.webp";
import type { Video } from "@/lib/video";

export type DeskItem = { slug: string; name: string; note: string; film?: string; video: Video | null; picture?: StaticImageData };

/** Where each waiting video floats on wide screens. On small ones they sit in a row underneath. */
const SPOTS = ["lg:left-0 lg:top-6", "lg:left-6 lg:top-[19rem]", "lg:right-8 lg:top-0", "lg:right-0 lg:top-[15rem]", "lg:right-4 lg:top-[30rem]", "lg:left-2 lg:top-[31rem]"];
const SWIPE = 40;

export function Desk({ items }: { items: DeskItem[] }) {
  const [index, setIndex] = useState(0);
  const [flying, setFlying] = useState(false);
  const busy = useRef(false);
  const start = useRef<{ x: number; y: number; mouse: boolean } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const mouse = useRef<HTMLButtonElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const item = items[index];

  /** Flies a waiting video into the screen. The screen is blank meanwhile, so nothing crosses a player. */
  const show = useCallback(
    async (next: number) => {
      const n = (next + items.length) % items.length;
      const tile = tiles.current[n];
      if (busy.current || !tile || !screen.current) return;
      busy.current = true;
      setIndex(n);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setFlying(true);
        const from = tile.getBoundingClientRect();
        const to = screen.current.getBoundingClientRect();
        const ghost = tile.cloneNode(true) as HTMLElement;
        ghost.setAttribute("aria-hidden", "true");
        ghost.style.cssText = `position:fixed;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;margin:0;z-index:50;opacity:1;pointer-events:none;animation:none;transform-origin:0 0`;
        document.body.append(ghost);
        const flight = ghost.animate(
          [{ transform: "none" }, { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})` }],
          { duration: 550, easing: "cubic-bezier(0.5, 0, 0.2, 1)", fill: "forwards" },
        );
        await flight.finished.catch(() => {});
        ghost.remove();
        setFlying(false);
      }
      busy.current = false;
    },
    [items.length],
  );

  // A sideways scroll anywhere on the desk, or any scroll over the pictured mouse, changes the video.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let last = 0;
    const wheel = (e: WheelEvent) => {
      const overMouse = mouse.current?.contains(e.target as Node);
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!overMouse && !sideways) return;
      e.preventDefault();
      const delta = sideways ? e.deltaX : e.deltaY;
      const quiet = e.timeStamp - last > 200; // one trackpad swipe sends a long stream of events
      last = e.timeStamp;
      if (quiet && Math.abs(delta) > 4) show(index + Math.sign(delta));
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [index, show]);

  const down = (e: PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY, mouse: !!mouse.current?.contains(e.target as Node) };
  };
  const up = (e: PointerEvent) => {
    const from = start.current;
    start.current = null;
    if (!from) return;
    const dx = e.clientX - from.x;
    const dy = e.clientY - from.y;
    if (from.mouse) {
      const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      show(index + (Math.abs(delta) > 10 ? -Math.sign(delta) : 1));
    } else if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) show(index - Math.sign(dx));
  };
  const key = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    show(index + (e.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <div ref={stage} role="group" aria-label="Top picks by section" tabIndex={0} onKeyDown={key} onPointerDown={down} onPointerUp={up} onPointerCancel={() => (start.current = null)} className="relative mt-6 touch-pan-y overflow-x-clip select-none">
      {/* With a video in it, the computer grows until the screen clears YouTube's 200px minimum. */}
      <div className={`relative left-1/2 -translate-x-1/2 ${item.video ? "has-video w-[max(100%,35rem)]" : "w-full"} max-w-[46rem]`}>
        <Image src={computer} alt="A beige nineties desktop computer" sizes="(min-width: 768px) 736px, 100vw" draggable={false} className="block h-auto w-full" />
        <div ref={screen} className="@container absolute top-[6.8%] left-[22.7%] h-[38.2%] w-[48.6%] overflow-hidden bg-[#070606]">
          {!flying && item.video?.type === "youtube" && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${item.video.id}`}
              title={item.film ?? `${item.name} video`}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="size-full border-0"
            />
          )}
          {!flying && item.video?.type === "file" && <video src={item.video.src} aria-label={`${item.name} video`} controls playsInline preload="metadata" className="size-full object-contain" />}
          {!item.video && (
            <div data-screen className={`flex size-full flex-col items-center justify-center p-2 text-center text-paper ${flying ? "invisible" : ""}`}>
              <span data-screen-name className="font-serif text-[11cqw] leading-tight">{item.name}</span>
              <span data-screen-note className="font-hand text-[8cqw] leading-tight text-blush">{item.note}</span>
              <span className="mt-2 text-[max(4cqw,0.7rem)] tracking-widest uppercase opacity-60">no video yet</span>
            </div>
          )}
        </div>
        {/* The pictured mouse: scroll or swipe on it, or tap it. */}
        <button ref={mouse} type="button" data-mouse aria-label="Next video" onClick={(e) => e.detail === 0 && show(index + 1)} className="absolute top-[89%] left-[72%] h-[13%] min-h-11 w-[26%] cursor-grab touch-none rounded-full" />
      </div>

      <ul className="mt-6 flex flex-wrap justify-center gap-3 lg:static lg:mt-0">
        {items.map((m, i) => (
          <li key={m.slug} className={`lg:absolute ${SPOTS[i]}`}>
            <button
              ref={(el) => {
                tiles.current[i] = el;
              }}
              type="button"
              aria-pressed={i === index}
              onClick={() => show(i)}
              data-tile
              data-slug={m.slug}
              data-name={m.name}
              data-note={m.note}
              style={{ animationDelay: `${i * -1.1}s` }}
              className={
                m.picture
                  ? // A photo card stays bright, with its name right under the picture.
                    "bob flex w-36 cursor-pointer flex-col items-center rounded-sm bg-paper p-1.5 pb-1 text-center text-ink shadow-[0_12px_24px_-8px_rgb(0_0_0/0.7)] aria-pressed:outline-2 aria-pressed:outline-offset-4 aria-pressed:outline-blush lg:w-44"
                  : "bob flex aspect-[4/3] w-28 cursor-pointer flex-col items-center justify-center gap-1 rounded-sm border border-paper/40 bg-[#070606] p-2 text-center text-paper shadow-[0_12px_24px_-8px_rgb(0_0_0/0.7)] aria-pressed:opacity-35 lg:w-36"
              }
            >
              {m.picture ? (
                <>
                  <Image src={m.picture} alt="" sizes="176px" draggable={false} className="block h-auto w-full" />
                  <span className="mt-1 font-hand text-2xl leading-7">{m.name.toLowerCase()}</span>
                </>
              ) : (
                <>
                  <span aria-hidden="true" className="text-xs">▶</span>
                  <span className="font-serif text-base leading-tight lg:text-lg">{m.name}</span>
                </>
              )}
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-center gap-4 text-center">
        <button type="button" aria-label="Previous video" onClick={() => show(index - 1)} className="button !px-0 w-11">←</button>
        <Link data-screen-link href={`/moods/${item.slug}`} className="group block min-h-11 min-w-44" aria-live="polite">
          <span data-caption className="block font-serif text-3xl leading-tight underline">{item.name}</span>
          <span className="block text-sm">{item.film ? `now: ${item.film} · ` : ""}see the whole list</span>
        </Link>
        <button type="button" aria-label="Next video" onClick={() => show(index + 1)} className="button !px-0 w-11">→</button>
      </div>
      <p className="mt-3 text-center font-hand text-2xl text-blush">swipe, or scroll on the mouse</p>
    </div>
  );
}
