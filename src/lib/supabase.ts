import { createBrowserClient } from "@supabase/ssr";

// Both are meant to be public. The secret key never belongs in this file or in a NEXT_PUBLIC_ name.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export type Ways = { google: boolean; apple: boolean; email: boolean };

/** Null until the two keys are set, so the site runs without a database. */
export const supabase = () => (url && key ? createBrowserClient(url, key) : null);

/** Which ways of signing in are switched on in the Supabase dashboard. */
export async function signInWays(): Promise<Ways> {
  const off = { google: false, apple: false, email: false };
  if (!url || !key) return off;
  try {
    const res = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } });
    if (!res.ok) return off;
    const { external } = await res.json();
    return { google: !!external?.google, apple: !!external?.apple, email: !!external?.email };
  } catch {
    return off;
  }
}
