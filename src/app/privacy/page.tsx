import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 px-4 py-10">
      <h1 className="display text-4xl">Privacy</h1>
      <p><strong>Watching.</strong> You don&apos;t need an account. Films play in YouTube&apos;s player, and YouTube handles what it collects there under Google&apos;s privacy policy.</p>
      <p><strong>Your likes and reviews.</strong> For now they stay in your own browser. Clearing its data removes them.</p>
      <p><strong>Signing in.</strong> If you sign in, our sign-in provider, Supabase, stores your email address and the basic account details Google or Apple share, and a cookie keeps you signed in. We never see a password.</p>
      <p><strong>Age.</strong> Accounts are for people aged 16 or over.</p>
      <p>Exporting and deleting your account from this site is still being built.</p>
    </article>
  );
}
