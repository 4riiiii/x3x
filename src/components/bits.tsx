/** Original scrapbook pieces: stars, tape, clips and torn edges. All decorative. */

const STAR = "M50 4l11 33 35 1-28 21 10 34-28-20-28 20 10-34L4 38l35-1z";

export function Star({ className = "", pattern }: { className?: string; pattern?: "leopard" | "zebra" }) {
  const id = `star-${pattern}`;
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      {pattern && (
        <defs>
          <pattern id={id} width="30" height="30" patternUnits="userSpaceOnUse">
            <rect width="30" height="30" fill={pattern === "leopard" ? "#d9b89c" : "#f8f3ee"} />
            {pattern === "leopard" ? (
              <g fill="none" stroke="#2a1a14" strokeWidth="3" strokeLinecap="round">
                <path d="M5 8q4-5 8 0M13 11q-4 4-8 1M20 20q5-4 7 2M25 25q-5 3-8-2M22 5h2M7 23h3" />
              </g>
            ) : (
              <path fill="#171215" d="M0 4q15 7 30 0v6q-15 6-30 0zM0 19q12-8 30 2v5q-17-9-30-2z" />
            )}
          </pattern>
        </defs>
      )}
      <path d={STAR} fill={pattern ? `url(#${id})` : "currentColor"} />
    </svg>
  );
}

export function Tape({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-6 w-20 bg-[#e5c3c9]/85 [clip-path:polygon(0_8%,6%_0,11%_12%,17%_0,100%_4%,94%_28%,100%_52%,95%_76%,100%_100%,8%_94%,0_100%,5%_70%,0_46%,6%_24%)] ${className}`}
    />
  );
}

export function Clip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 56" aria-hidden="true" className={`pointer-events-none absolute h-12 w-9 drop-shadow-sm ${className}`}>
      <path fill="none" stroke="#8d8689" strokeWidth="2.5" d="M13 32L9 10q-1-6 11-6t11 6l-4 22" />
      <path fill="#171215" d="M5 30h30l3 22H2z" />
      <path stroke="#fff" strokeOpacity=".35" strokeWidth="2" d="M7 36h26" />
    </svg>
  );
}

export function Barcode({ code }: { code: string }) {
  const bars = [...`${code}x3x${code}`].flatMap((c, i) => {
    const n = c.charCodeAt(0) + i;
    return [1 + (n % 3), 1 + ((n >> 2) % 2)];
  });
  const positions = bars.map((_, i) => bars.slice(0, i).reduce((a, b) => a + b, 0));
  const width = positions.at(-1)! + bars.at(-1)!;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} 20`} preserveAspectRatio="none" className="inline-block h-6 w-28 fill-current">
      {bars.map((w, i) => (i % 2 ? null : <rect key={i} x={positions[i]} width={w} height="20" />))}
    </svg>
  );
}

/** Torn-paper edge. `color` sets the two papers: text- is the one tearing, bg- the one behind. */
export function Torn({ color }: { color: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 20" preserveAspectRatio="none" className={`torn ${color}`}>
      <path fill="currentColor" d="M0 20V11l9 2 7-5 12 4 10-2 8 4 14-6 9 3 13-1 8 5 15-4 7-4 12 6 11-2 9 3 13-7 10 4 14 1 8-5 12 6 9-2 15 3 8-6 11 4 13-3 10 5 12-6 9 2 14-2 8 6 11-4 13 1 10-5 9 6 12-3 8 2 9-4L400 12V20z" />
    </svg>
  );
}
