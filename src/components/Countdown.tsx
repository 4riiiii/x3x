"use client";
import { useEffect, useState } from "react";
import { nextDrop } from "@/lib/drop";

export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setLeft(nextDrop(now).getTime() - now.getTime());
    };
    const first = setTimeout(tick, 0);
    const every = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);

  const s = left === null ? null : Math.floor(left / 1000);
  const units = [
    ["days", s === null ? null : Math.floor(s / 86400)],
    ["hrs", s === null ? null : Math.floor(s / 3600) % 24],
    ["min", s === null ? null : Math.floor(s / 60) % 60],
    ["sec", s === null ? null : s % 60],
  ] as const;

  return (
    <div role="timer" aria-label="Time until the next drop" className="sticker inline-flex gap-2 bg-ink p-2 font-vhs text-acid">
      {units.map(([label, value]) => (
        <span key={label} className="min-w-14 text-center">
          <span className="block text-4xl leading-8">{value === null ? "--" : String(value).padStart(2, "0")}</span>
          <span className="text-lg uppercase">{label}</span>
        </span>
      ))}
    </div>
  );
}
