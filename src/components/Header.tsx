import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const LINKS = [
  { href: "/#moods", label: "Moods" },
  { href: "/#drop", label: "The Drop" },
  { href: "/#leaderboard", label: "Top 10" },
];

export function Header() {
  return (
    <header className="border-b-4 border-ink bg-acid">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2">
        <Link href="/" className="sticker -rotate-3 bg-tomato px-3 py-1 font-shout text-2xl leading-9" aria-label={`${SITE_NAME} home`}>
          {SITE_NAME}
        </Link>
        <nav aria-label="Main">
          <ul className="flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-11 items-center px-2 text-sm font-extrabold uppercase underline-offset-4 hover:underline sm:px-4 sm:text-base">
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
