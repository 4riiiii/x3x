"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { signInWays, supabase, type Ways } from "@/lib/supabase";

const PROVIDERS = [
  { id: "google", label: "continue with Google" },
  { id: "apple", label: "continue with Apple" },
] as const;

export function SignIn() {
  const [ways, setWays] = useState<Ways | null>(null);
  const [user, setUser] = useState<string | null>(null);
  const [adult, setAdult] = useState(false);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    signInWays().then(setWays);
    // Google and Apple report a cancelled or failed sign-in in the address.
    const failed = new URLSearchParams(location.search).get("error_description");
    if (failed) queueMicrotask(() => setNote(`That didn't work: ${failed}`));
    const db = supabase();
    if (!db) return;
    const { data } = db.auth.onAuthStateChange((_event, session) => setUser(session?.user.email ?? (session ? "your account" : null)));
    return () => data.subscription.unsubscribe();
  }, []);

  /** Nothing is sent anywhere until the age box is ticked. */
  function ready() {
    if (!adult) setNote("Please tick the box to say you're 16 or over.");
    return adult;
  }

  async function withProvider(provider: "google" | "apple") {
    const db = supabase();
    if (!db || !ready()) return;
    setBusy(true);
    const { error } = await db.auth.signInWithOAuth({ provider, options: { redirectTo: `${location.origin}/login` } });
    if (error) {
      setNote(`That didn't work: ${error.message}`);
      setBusy(false);
    }
  }

  async function withEmail(e: FormEvent) {
    e.preventDefault();
    const db = supabase();
    if (!db || !ready()) return;
    setBusy(true);
    const { error } = await db.auth.signInWithOtp({ email, options: { emailRedirectTo: `${location.origin}/login` } });
    setNote(error ? `That didn't work: ${error.message}` : "Check your email, and open the link in this same browser.");
    setBusy(false);
  }

  if (user) {
    return (
      <div className="text-center">
        <p className="break-words">You&apos;re signed in as <strong>{user}</strong>.</p>
        <button type="button" className="button mt-4" onClick={() => supabase()?.auth.signOut()}>sign out</button>
      </div>
    );
  }

  const nothingOn = ways && !ways.google && !ways.apple && !ways.email;

  return (
    <>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
        <input type="checkbox" checked={adult} onChange={(e) => { setAdult(e.target.checked); setNote(""); }} className="size-6 shrink-0 accent-ink" />
        I&apos;m 16 or over
      </label>

      <div className="mt-4 grid gap-3">
        {PROVIDERS.map((p) => (
          <button key={p.id} type="button" disabled={busy || !ways?.[p.id]} onClick={() => withProvider(p.id)} className="button min-h-12 disabled:cursor-not-allowed disabled:opacity-50">
            {p.label}
            {ways && !ways[p.id] && " (not on yet)"}
          </button>
        ))}
      </div>

      <p className="my-5 text-center font-hand text-2xl">or get a link by email</p>

      <form onSubmit={withEmail}>
        <label htmlFor="email" className="block text-sm font-bold">Email</label>
        <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 min-h-12 w-full border-b-2 border-ink bg-white px-3 text-base" />
        <button type="submit" disabled={busy || !ways?.email} className="button mt-3 min-h-12 w-full disabled:cursor-not-allowed disabled:opacity-50">
          email me a link{ways && !ways.email && " (not on yet)"}
        </button>
      </form>

      <p role="status" className="mt-4 text-sm font-semibold">{note || (nothingOn ? "Sign-in isn't connected yet. Everything can still be watched without it." : "")}</p>
      <p className="mt-4 text-sm">No passwords. <Link href="/privacy" className="underline">What we keep about you</Link>.</p>
    </>
  );
}
