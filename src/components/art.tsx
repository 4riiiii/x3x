import type { Film, MoodSlug } from "@/lib/films";

const ink = { stroke: "#000", strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** Original "product" drawings, one per mood. */
const PRODUCTS: Record<MoodSlug, React.ReactNode> = {
  "dinners-ready": (
    <g {...ink}>
      <path fill="#FFF6DC" d="M20 96h160l-14 52H34z" />
      <path fill="#1B2BE0" d="M32 104h56l-4 34H42z" />
      <circle cx="115" cy="120" r="17" fill="#F4F01E" />
      <circle cx="148" cy="119" r="13" fill="#FF4FA3" />
      <path fill="none" d="M62 80c-12-14 12-20 0-36M100 80c-12-14 12-20 0-36M138 80c-12-14 12-20 0-36" />
    </g>
  ),
  "cant-sleep": (
    <g {...ink}>
      <path fill="#FFF6DC" d="M80 16h40v22H80z" />
      <path fill="#4FA8F5" d="M84 38h32l26 30v80q0 10-10 10H68q-10 0-10-10V68z" />
      <path fill="#FFF6DC" d="M58 80h84v54H58z" />
      <path fill="#F4F01E" d="M108 88a22 22 0 1 0 14 34 18 18 0 0 1-14-34z" />
      <path fill="none" d="M150 30h18l-18 20h18M170 8h10l-10 12h10" />
    </g>
  ),
  "need-a-cry": (
    <g {...ink}>
      <path fill="#FFF6DC" d="M70 76c0-30 24-20 24-48 14 14 34 8 30 30 12-4 16 6 8 18z" />
      <path fill="#FF4FA3" d="M36 74h128v80H36z" />
      <path fill="#000" d="M68 74h64l-8 10H76z" />
      <path fill="#4FA8F5" d="M100 98c14 18 20 26 20 34a20 20 0 0 1-40 0c0-8 6-16 20-34zM172 36c8 10 11 15 11 20a11 11 0 0 1-22 0c0-5 3-10 11-20zM28 32c8 10 11 15 11 20a11 11 0 0 1-22 0c0-5 3-10 11-20z" />
    </g>
  ),
  "freak-me-out": (
    <g {...ink}>
      <path fill="#F4F01E" d="M62 22h76v22H62z" />
      <path fill="#FFF6DC" d="M56 44h88q14 8 14 24v76q0 14-14 14H56q-14 0-14-14V68q0-16 14-24z" />
      <circle cx="100" cy="102" r="36" fill="#fff" />
      <circle cx="108" cy="104" r="17" fill="#1B2BE0" />
      <circle cx="110" cy="105" r="7" fill="#000" />
      <path fill="none" stroke="#F0421C" d="M66 92l14 6M68 122l14-8M92 68l4 12" />
      <path fill="none" d="M16 60l14 10M184 60l-14 10M14 116h16M186 116h-16" />
    </g>
  ),
  "make-me-laugh": (
    <g {...ink}>
      <path fill="#F0421C" d="M30 92c0-80 140-80 140 0z" />
      <path fill="#fff" d="M34 80h132v18l-17 10-16-10-16 10-17-10-17 10-16-10-16 10-17-10z" />
      <path fill="#fff" d="M34 132l17-10 16 10 16-10 17 10 17-10 16 10 16-10 17 10v10H34z" />
      <path fill="#F0421C" d="M30 138h140c0 36-140 36-140 0z" />
      <path fill="#FFF6DC" d="M170 100h16v-14h10v40h-10v-14h-16z" />
    </g>
  ),
};

export function MoodArt({ mood, className = "" }: { mood: MoodSlug; className?: string }) {
  return (
    <svg viewBox="0 0 200 170" aria-hidden="true" className={className}>
      {PRODUCTS[mood]}
    </svg>
  );
}

const PALETTE = ["#1B2BE0", "#F4F01E", "#F0421C", "#FF4FA3", "#4FA8F5", "#FFF6DC"];

/** Generated placeholder sleeve art: sunburst plus a simple shape, seeded by film id. */
export function Poster({ film, className = "" }: { film: Film; className?: string }) {
  const n = Number(film.id.replace(/\D/g, "")) || 0;
  const bg = PALETTE[n % 6];
  const ray = PALETTE[(n + 2) % 6];
  const fg = PALETTE[(n + 4) % 6];
  const shapes = [
    <circle key="c" cx="160" cy="90" r="44" />,
    <path key="t" d="M160 40l52 92H108z" />,
    <path key="h" d="M116 92l44-40 44 40v44h-88z" />,
    <path key="s" d="M160 40l14 34 37 3-28 24 9 36-32-20-32 20 9-36-28-24 37-3z" />,
    <path key="m" d="M176 44a48 48 0 1 0 28 74 40 40 0 0 1-28-74z" />,
  ];
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`block ${className}`}>
      <rect width="320" height="180" fill={bg} />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} fill={ray} d="M160 90L400 60v40z" transform={`rotate(${i * 40 + n * 13} 160 90)`} />
      ))}
      <g fill={fg} stroke="#000" strokeWidth="5" strokeLinejoin="round">{shapes[n % shapes.length]}</g>
    </svg>
  );
}
