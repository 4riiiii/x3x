import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-hotpink px-4 py-20 text-center">
      <h1 className="font-shout text-5xl uppercase">404: Discontinued</h1>
      <p className="mt-4 text-lg">We don&apos;t stock that page. We may never have.</p>
      <Link href="/" className="sticker mt-8 inline-flex min-h-11 -rotate-2 items-center bg-acid px-6 font-extrabold uppercase">Back to the shop</Link>
    </section>
  );
}
