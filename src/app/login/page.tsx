import type { Metadata } from "next";
import { MoonColumn, MoonRow } from "@/components/Moons";
import { SignIn } from "@/components/SignIn";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="flex min-h-full justify-center gap-6 bg-black px-4 py-8 text-[#f6ecd9]">
      <MoonColumn side="left" moons={[["gold", 8, -6], ["grin", 10, 0], ["cat", 9, -4], ["blood", 9, 0], ["stars", 10, 5]]} />
      <div className="w-full max-w-sm">
        <MoonRow moons={[["yellow", 5.5, -8], ["asleep", 7.5, 0], ["brass", 5.5, 8]]} />
        <p className="mt-4 text-center font-hand text-3xl">come on in</p>
        <h1 className="display mt-1 text-center text-5xl">Sign in</h1>
        <p className="mt-3 text-center">For reviews, stickers, lists and following people. Watching never needs an account.</p>
        <div className="print mt-6 p-6">
          <SignIn />
        </div>
        <MoonRow className="mt-6 lg:hidden" moons={[["wide", 6.5, -4], ["cat", 6, 3], ["silver", 6.5, 5]]} />
        <MoonRow className="mt-4 lg:hidden" moons={[["stars", 6.5, 4], ["kittens", 5.5, -5], ["dotted", 6.5, 0]]} />
      </div>
      <MoonColumn side="right" moons={[["dotted", 10, -4], ["wide", 9, 5], ["amber", 9, 0], ["silver", 10, -6], ["kittens", 8, 6]]} />
    </div>
  );
}
