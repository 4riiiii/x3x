"use client";
import { useRouter } from "next/navigation";

export function SurpriseMe({ slugs }: { slugs: string[] }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => router.push(`/films/${slugs[Math.floor(Math.random() * slugs.length)]}`)}
      className="sticker min-h-14 -rotate-2 cursor-pointer bg-tomato px-8 py-3 font-shout text-2xl uppercase active:translate-x-1 active:translate-y-1 active:shadow-none"
    >
      Surprise me!
    </button>
  );
}
