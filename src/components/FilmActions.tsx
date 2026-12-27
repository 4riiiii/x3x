"use client";
import { useState } from "react";

const STICKERS = ["made me cry", "wtf was that", "laughed out loud", "rewatching at 2am", "need to talk about it"];
const COLORS = ["bg-bluesky", "bg-hotpink", "bg-acid", "bg-cream", "bg-tomato"];
const PREVIEW = "Preview only: nothing is saved until sign-in arrives in stage 3.";

export function Stickers() {
  const [on, setOn] = useState<string[]>([]);
  return (
    <div>
      <ul className="flex flex-wrap gap-3">
        {STICKERS.map((s, i) => {
          const active = on.includes(s);
          return (
            <li key={s}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => setOn(active ? on.filter((x) => x !== s) : [...on, s])}
                className={`sticker min-h-11 cursor-pointer rounded-full px-4 py-2 text-sm font-extrabold uppercase ${i % 2 ? "rotate-2" : "-rotate-2"} ${active ? `slap ${COLORS[i]}` : "bg-white"}`}
              >
                {active ? "✔ " : ""}{s}
              </button>
            </li>
          );
        })}
      </ul>
      <p role="status" className="mt-4 text-sm">{on.length ? PREVIEW : "Slap one on."}</p>
    </div>
  );
}

export function AddToList() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="sticker min-h-11 cursor-pointer bg-acid px-5 py-2 font-extrabold uppercase">
        + Add to list
      </button>
      {open && (
        <ul className="mt-3 flex flex-wrap gap-3">
          {["Watch Later", "Watched"].map((l) => (
            <li key={l}>
              <button type="button" aria-pressed={picked === l} onClick={() => setPicked(l)} className="min-h-11 cursor-pointer border-[3px] border-ink bg-white px-4 font-bold aria-pressed:bg-bluesky">
                {l}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p role="status" className="mt-2 text-sm">{picked ? PREVIEW : ""}</p>
    </div>
  );
}

export function ReviewForm() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label htmlFor="review" className="block font-bold">Your one-line review</label>
      <input
        id="review"
        value={text}
        maxLength={140}
        required
        autoComplete="off"
        onChange={(e) => {
          setText(e.target.value);
          setSent(false);
        }}
        className="mt-1 min-h-12 w-full border-[3px] border-ink bg-white px-3 text-base"
      />
      <div className="mt-2 flex items-center justify-between gap-3">
        <span className="text-sm tabular-nums">{140 - text.length} characters left</span>
        <button type="submit" className="sticker min-h-11 cursor-pointer bg-hotpink px-5 font-extrabold uppercase">Post it</button>
      </div>
      <p role="status" className="mt-2 text-sm">{sent ? PREVIEW : ""}</p>
    </form>
  );
}
