import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-pad py-32 text-center">
      <p className="eyebrow mb-4 justify-center flex">404</p>
      <h1 className="font-display text-3xl md:text-4xl text-ink">This page isn&apos;t on the network.</h1>
      <p className="mt-4 text-ink-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="focus-ring mt-8 inline-block text-signal font-mono text-sm">
        ← Back home
      </Link>
    </div>
  );
}
