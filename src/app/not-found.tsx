import Link from "next/link";

export default function NotFound() {
  return (
    <section className="paper-rose px-4 py-24 text-center">
      <h1 className="display text-7xl">404</h1>
      <p className="mt-2 font-hand text-3xl">this page wandered off</p>
      <Link href="/" className="button mt-8">back home</Link>
    </section>
  );
}
