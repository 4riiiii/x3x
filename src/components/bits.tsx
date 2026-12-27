import type { ReactNode } from "react";

export function Starburst({ children, className = "", color = "bg-acid" }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <span className={`wobble inline-grid aspect-square place-items-center ${className}`}>
      <span className="burst col-start-1 row-start-1 size-full bg-ink" />
      <span className={`burst col-start-1 row-start-1 size-[90%] ${color}`} />
      <span className="relative col-start-1 row-start-1 max-w-[70%] text-center font-shout leading-none">{children}</span>
    </span>
  );
}

export function PriceTag({ children, className = "bg-acid" }: { children: ReactNode; className?: string }) {
  return <span className={`price-tag inline-block py-1 pl-6 pr-3 font-vhs text-xl leading-6 ${className}`}>{children}</span>;
}

export function Barcode({ code }: { code: string }) {
  const bars = [...`${code}x3x${code}`].flatMap((c, i) => {
    const n = c.charCodeAt(0) + i;
    return [1 + (n % 3), 1 + ((n >> 2) % 2)];
  });
  const positions = bars.map((_, i) => bars.slice(0, i).reduce((a, b) => a + b, 0));
  const width = positions.at(-1)! + bars.at(-1)!;
  return (
    <span aria-hidden="true" className="inline-block border-2 border-ink bg-white px-2 pt-1 text-ink">
      <svg viewBox={`0 0 ${width} 20`} preserveAspectRatio="none" className="h-6 w-28">
        {bars.map((w, i) => (i % 2 ? null : <rect key={i} x={positions[i]} width={w} height="20" />))}
      </svg>
      <span className="block font-vhs text-sm leading-4">X3X-{code.toUpperCase()}</span>
    </span>
  );
}

/** Torn-paper edge. `color` is the colour of the paper doing the tearing. */
export function Torn({ color, flip = false }: { color: string; flip?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 20" preserveAspectRatio="none" className={`torn ${color} ${flip ? "rotate-180" : ""}`}>
      <path fill="currentColor" d="M0 20V9l17 6 14-11 22 9 19-7 16 10 25-13 18 9 21-4 17 10 24-12 20 8 15-6 26 10 19-13 23 11 17-6 21 9 18-11 24 8 17-7 20 6 7-3v12z" />
    </svg>
  );
}
