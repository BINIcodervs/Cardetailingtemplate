import { useState } from 'react';
import { site, type Language } from '@/config/site';
import { getCopy } from '@/lib/i18n';

interface HeaderProps {
  lang: Language;
  onBookClick: () => void;
}

export function Header({ lang, onBookClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = getCopy(lang);

  const navLinks = [
    { href: '#preview', label: copy.nav.preview },
    { href: '#services', label: copy.nav.services },
    { href: '#case-log', label: copy.nav.caseLog },
    { href: '#studio', label: copy.nav.studio },
  ];

  const handleBook = () => {
    setMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md border-b border-line">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element brand wordmark */}
        <a
          href="#top"
          className="font-display text-h4 font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85"
        >
          {site.brand.wordmark}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={copy.nav.primaryAria}
          className="hidden md:flex items-center gap-7 text-small text-muted"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-ink underline-offset-8 hover:underline decoration-line"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu trigger on small viewports) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBook}
            className="inline-flex h-10 items-center justify-center rounded bg-accent px-5 text-small font-medium text-on-accent whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
          >
            {copy.nav.bookBay}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-line text-ink md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M4 4l10 10M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2.5 5h13M2.5 9h13M2.5 13h13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={copy.nav.mobileAria}
          className="border-t border-line bg-bg px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex h-11 items-center text-body text-ink transition-colors duration-150 hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
