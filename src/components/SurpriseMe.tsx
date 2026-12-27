"use client";
import { useRouter } from "next/navigation";

export function SurpriseMe({ slugs }: { slugs: string[] }) {
  const router = useRouter();
  return (
    <button type="button" onClick={() => router.push(`/films/${slugs[Math.floor(Math.random() * slugs.length)]}`)} className="button text-base">
      surprise me ✶
    </button>
  );
}
