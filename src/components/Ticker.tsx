"use client";
import { useState } from "react";

const LINES = [
  "CALL NOW (or just press play)",
  "WAS: 2 hours of scrolling. NOW: 9 minutes.",
  "Side effects may include crying",
  "New drop every Friday, 7pm Dublin time",
  "No account needed to watch",
];

export function Ticker() {
  const [paused, setPaused] = useState(false);
  const run = LINES.map((l) => <span key={l} className="px-4">★ {l}</span>);
  return (
    <aside aria-label="Announcements" className={`fixed inset-x-0 bottom-0 z-40 flex border-t-4 border-acid bg-ink font-vhs text-2xl text-acid ${paused ? "ticker-paused" : ""}`}>
      <button type="button" onClick={() => setPaused(!paused)} className="min-h-11 shrink-0 border-r-4 border-acid px-3 motion-reduce:hidden">
        {paused ? "PLAY" : "PAUSE"}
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
