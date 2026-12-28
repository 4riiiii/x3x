import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const LINKS = [
  { href: "/#moods", label: "moods" },
  { href: "/#drop", label: "the drop" },
  { href: "/#leaderboard", label: "picks" },
  { href: "/login", label: "sign in" },
];

export function Header() {
  return (
    <header className="paper-cream relative z-10 shrink-0 border-b border-ink/20">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <Link href="/" className="flex min-h-11 items-center font-serif text-3xl italic" aria-label={`${SITE_NAME} home`}>
          {SITE_NAME}
        </Link>
        <nav aria-label="Main">
          <ul className="flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap px-1.5 text-sm font-semibold underline-offset-8 hover:underline sm:px-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
