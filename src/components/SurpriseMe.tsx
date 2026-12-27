"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import dice from "@/assets/dice.webp";

export function SurpriseMe({ slugs }: { slugs: string[] }) {
  const router = useRouter();
  return (
    <button type="button" onClick={() => router.push(`/films/${slugs[Math.floor(Math.random() * slugs.length)]}`)} className="button relative text-base">
      surprise me ✶
      <Image
        src={dice}
        alt=""
        sizes="96px"
        className="pointer-events-none absolute -top-5 left-full -ml-2 h-auto w-20 max-w-none rotate-6 drop-shadow-[0_5px_8px_rgb(67_32_46/0.45)] sm:-top-7 sm:w-24"
      />
    </button>
  );
}
