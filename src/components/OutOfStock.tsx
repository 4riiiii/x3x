import { Star } from "./bits";

/** Shown when a film has no video, or (from stage 2) when YouTube says it is gone or can't be embedded. */
export function OutOfStock() {
  return (
    <div className="paper-wine flex aspect-video flex-col items-center justify-center gap-1 p-4 text-center">
      <Star className="size-7 sm:size-12" />
      <p className="display text-3xl sm:text-6xl">Out of stock</p>
      <p className="font-hand text-2xl leading-6 sm:text-4xl">someone borrowed this tape</p>
      <p className="mt-1 text-xs sm:text-sm">No video yet. Placeholder films don&apos;t have one.</p>
    </div>
  );
}
