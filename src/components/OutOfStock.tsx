/** Shown when a film has no video, or (from stage 2) when YouTube says it is gone or can't be embedded. */
export function OutOfStock() {
  return (
    <div className="bg-royal flex aspect-video flex-col items-center justify-center gap-2 p-4 text-center text-cream">
      <p className="sticker -rotate-3 bg-tomato px-4 py-1 font-shout text-2xl uppercase text-ink sm:text-5xl">Out of stock</p>
      <p className="font-vhs text-2xl leading-6 text-acid sm:text-3xl">Our warehouse goose ate this tape.</p>
      <p className="text-sm">No video yet. Placeholder films don&apos;t have one.</p>
    </div>
  );
}
