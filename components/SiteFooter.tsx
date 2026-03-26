import Link from "next/link";
import { Heart, MapPin, ExternalLink } from "lucide-react";

const categories = [
  { name: "Crisis", href: "/crisis" },
  { name: "Food", href: "/food" },
  { name: "Housing", href: "/housing" },
  { name: "Healthcare", href: "/healthcare" },
  { name: "Recovery", href: "/recovery" },
  { name: "Legal", href: "/legal" },
  { name: "Employment", href: "/employment" },
  { name: "Transportation", href: "/transportation" },
];

const quickLinks = [
  { name: "Get Matched", href: "/quiz" },
  { name: "Printable Resources", href: "/printable" },
  { name: "Submit a Resource", href: "/submit" },
  { name: "Share Help Now ATX", href: "/share" },
];

export function SiteFooter() {
  return (
    <footer className="bg-hf-elevated border-t border-[var(--hf-glass-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <h3 className="font-heading text-xl text-cream mb-4">
              Help Now ATX
            </h3>
            <p className="text-[var(--hf-text-secondary)] text-sm mb-4">
              Real help. Right now. No judgment.
            </p>
            <div className="flex items-center gap-2 text-[var(--hf-text-muted)] text-sm">
              <MapPin className="w-4 h-4" />
              <span>Serving Travis County, TX</span>
            </div>
            <p className="text-[var(--hf-text-muted)] text-sm mt-2">
              515 resources — verification in progress.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-cream mb-4">Resources</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    href={cat.href}
                    className="text-[var(--hf-text-secondary)] hover:text-cream text-sm transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-cream mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--hf-text-secondary)] hover:text-cream text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/about"
                  className="text-[var(--hf-text-secondary)] hover:text-cream text-sm transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/partners"
                  className="text-[var(--hf-text-secondary)] hover:text-cream text-sm transition-colors"
                >
                  Partners
                </Link>
              </li>
            </ul>
          </div>

          {/* Heart Forward Foundation */}
          <div>
            <h4 className="font-semibold text-cream mb-4">Powered By</h4>
            <Link
              href="https://heartforwardfoundation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-4 rounded-xl bg-[var(--hf-glass)] border border-[var(--hf-glass-border)] hover:bg-[var(--hf-plum)]/20 transition-colors group"
            >
              <Heart className="w-8 h-8 text-[var(--hf-plum-light)] fill-current flex-shrink-0" />
              <div>
                <p className="font-semibold text-cream text-sm group-hover:text-[var(--hf-plum-light)]">
                  Heart Forward Foundation
                </p>
                <p className="text-[var(--hf-text-muted)] text-xs mt-1">
                  Recovery living scholarships, harm reduction resources, and community education.
                </p>
                <span className="inline-flex items-center gap-1 text-[var(--hf-plum-light)] text-xs mt-2">
                  Learn more <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </Link>

            <div className="mt-4">
              <p className="text-[var(--hf-text-muted)] text-xs">
                Need recovery living support?
              </p>
              <Link
                href="https://heartforwardfoundation.com/scholarships/eligibility?utm_source=helpnowatx&utm_medium=footer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--hf-accent)] hover:text-[var(--hf-accent-hover)] text-sm font-medium transition-colors"
              >
                Check scholarship eligibility →
              </Link>
            </div>
          </div>
        </div>

        {/* Verification Transparency Notice */}
        <div className="mt-10 p-4 rounded-xl bg-amber-950/30 border border-amber-800/40">
          <p className="text-amber-400/90 text-xs leading-relaxed">
            <span className="font-semibold">⚠️ Data Transparency:</span> This directory contains 515 resources sourced from the community and public records. As of March 2026, <strong>6 have been fully verified</strong>, 56 partially confirmed, and 415 are community-sourced and not yet independently verified. We are actively working through verification. Resources marked "Unverified" may contain outdated information — always call ahead. <Link href="/about" className="underline hover:text-amber-300">Learn about our verification process →</Link>
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-[var(--hf-glass-border)]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[var(--hf-text-muted)] text-sm">
            <p>© {new Date().getFullYear()} Help Now ATX × Heart Forward Foundation</p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-cream transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-cream transition-colors">
                Terms
              </Link>
              <Link href="/accessibility" className="hover:text-cream transition-colors">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
