import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-max section-pad py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-lg">VISAKH</p>
          <p className="mt-2 text-sm text-ink-muted">Beyond the System.</p>
        </div>

        <div>
          <p className="eyebrow mb-3">Navigation</p>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li><Link href="/about" className="focus-ring hover:text-ink">About</Link></li>
            <li><Link href="/expertise" className="focus-ring hover:text-ink">Expertise</Link></li>
            <li><Link href="/projects" className="focus-ring hover:text-ink">Projects</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-3">Community</p>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li><Link href="/community" className="focus-ring hover:text-ink">Community</Link></li>
            <li><Link href="/knowledge" className="focus-ring hover:text-ink">Knowledge</Link></li>
            <li><Link href="/contact" className="focus-ring hover:text-ink">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-3">Elsewhere</p>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li>
              <a
                href="#"
                className="focus-ring hover:text-ink"
                aria-label="LinkedIn (placeholder link)"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-max section-pad py-6 flex flex-col md:flex-row gap-3 md:gap-6 justify-between text-xs text-ink-faint">
          <p>© {new Date().getFullYear()} Visakh. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="focus-ring hover:text-ink-muted">Privacy</Link>
            <Link href="#" className="focus-ring hover:text-ink-muted">Terms</Link>
            <Link href="#" className="focus-ring hover:text-ink-muted">Community Guidelines</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
