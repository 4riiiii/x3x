"use client";
import { useState } from "react";

const LINES = [
  "was: two hours of scrolling. now: nine minutes.",
  "side effects may include crying",
  "new drop every friday, 7pm dublin time",
  "no account needed to watch",
];

export function Ticker() {
  const [paused, setPaused] = useState(false);
  const run = LINES.map((l) => <span key={l} className="px-4">{l} <span aria-hidden="true" className="pl-6">✶</span></span>);
  return (
    <aside aria-label="Announcements" className={`ticker fixed inset-x-0 bottom-0 z-40 flex bg-ink font-serif text-base italic text-paper ${paused ? "ticker-paused" : ""}`}>
      <button type="button" onClick={() => setPaused(!paused)} className="min-h-11 min-w-16 shrink-0 cursor-pointer border-r border-paper/30 px-3 font-sans text-xs font-bold not-italic motion-reduce:hidden">
        {paused ? "play" : "pause"}
      </button>
      <div className="flex min-h-11 flex-1 items-center overflow-hidden whitespace-nowrap">
        <div className="ticker-track flex w-max">
          <div>{run}</div>
          <div aria-hidden="true">{run}</div>
        </div>
      </div>
    </aside>
  );
}
