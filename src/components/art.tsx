import type { Film, MoodSlug } from "@/lib/films";

/**
 * Original two-tone "photographs", one scene per mood, printed with halftone dots.
 * Placeholder sleeves and mood prints until real stills exist.
 */
const SCENES: Record<MoodSlug, React.ReactNode> = {
  "dinners-ready": (
    <>
      <circle cx="160" cy="52" r="58" fill="#f4dde0" opacity=".35" />
      <path fill="#f8f3ee" d="M157 66h6v62h-6z" />
      <path fill="#fff3d9" d="M160 34q14 18 0 30q-14-12 0-30z" />
      <path fill="#2b141d" d="M0 132h320v68H0z" />
      <ellipse cx="78" cy="146" rx="46" ry="9" fill="#ead2d7" />
      <ellipse cx="242" cy="146" rx="46" ry="9" fill="#ead2d7" />
      <path fill="none" stroke="#ead2d7" strokeWidth="3" d="M126 96q0 26 12 26t12-26zM138 122v20m-10 1h20" />
    </>
  ),
  "cant-sleep": (
    <>
      <path fill="#2b141d" d="M70 18h180v164H70z" />
      <path fill="#f8f3ee" d="M172 40a34 34 0 1 0 38 44a28 28 0 0 1-38-44z" />
      <path stroke="#ead2d7" strokeWidth="6" fill="none" d="M70 18h180v164H70zM160 18v164M70 110h180" />
      <path fill="#ead2d7" d="M38 10h46q-6 90 12 180H38zM282 10h-46q6 90-12 180h58z" />
    </>
  ),
  "need-a-cry": (
    <>
      <path fill="#2b141d" d="M0 146q70-26 150-6t170-8v68H0z" />
      <path fill="#171215" d="M150 92a13 13 0 1 1 1 0zM138 108q13-12 26 0l5 52h-36z" />
      <g stroke="#f8f3ee" strokeWidth="1.6" strokeLinecap="round" opacity=".75">
        <path d="M30 20l-8 22M76 54l-8 22M120 14l-8 22M196 34l-8 22M250 8l-8 22M292 62l-8 22M46 100l-8 22M226 88l-8 22M172 6l-8 22M104 80l-8 22M270 116l-8 22" />
      </g>
    </>
  ),
  "freak-me-out": (
    <>
      <path fill="#2b141d" d="M0 0h320v200H0z" />
      <path fill="#f4dde0" d="M140 34h40v132h-40z" />
      <path fill="#f4dde0" opacity=".28" d="M140 166h40l74 34H92z" />
      <path fill="#171215" d="M162 62a9 9 0 1 1 1 0zM154 74q9-6 18 0l3 92h-24z" />
      <path fill="#43202e" d="M180 34l30 -10v150l-30-8z" />
    </>
  ),
  "make-me-laugh": (
    <>
      <path fill="#2b141d" d="M0 150h320v50H0z" />
      <path stroke="#f8f3ee" strokeWidth="1.5" d="M160 0v42" />
      <circle cx="160" cy="88" r="46" fill="#ead2d7" />
      <g fill="none" stroke="#43202e" strokeWidth="1.5">
        <path d="M116 74h88M114 90h92M118 106h84M160 42v92" />
        <ellipse cx="160" cy="88" rx="22" ry="46" />
      </g>
      <g fill="#f8f3ee">
        <path d="M74 50l4 12 12 4-12 4-4 12-4-12-12-4 12-4zM246 88l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM236 30l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
      </g>
    </>
  ),
};

const TONES = ["#a5506c", "#7d5560", "#8a3f57", "#96707a"];

export function Scene({ mood, tone = 0, flip = false, className = "" }: { mood: MoodSlug; tone?: number; flip?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`block ${className}`}>
      <defs>
        <pattern id="halftone" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.1" fill="#171215" opacity=".22" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={TONES[tone % TONES.length]} />
      <g transform={flip ? "matrix(-1 0 0 1 320 0)" : undefined}>{SCENES[mood]}</g>
      <rect width="320" height="200" fill="url(#halftone)" />
    </svg>
  );
}

export function Poster({ film, className = "" }: { film: Film; className?: string }) {
  const n = Number(film.id.replace(/\D/g, "")) || 0;
  return <Scene mood={film.mood} tone={n} flip={n % 2 === 0} className={className} />;
}
