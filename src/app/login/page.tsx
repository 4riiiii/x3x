import type { Metadata } from "next";
import { SignIn } from "@/components/SignIn";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="paper-blush min-h-full px-4 py-10">
      <div className="mx-auto max-w-sm">
        <p className="text-center font-hand text-3xl">come on in</p>
        <h1 className="display mt-1 text-center text-5xl">Sign in</h1>
        <p className="mt-3 text-center">For reviews, stickers, lists and following people. Watching never needs an account.</p>
        <div className="print mt-8 -rotate-[0.5deg] p-6">
          <SignIn />
        </div>
      </div>
    </div>
  );
}
