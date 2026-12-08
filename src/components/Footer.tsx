import { site } from '@/config/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-page flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="#top"
            className="font-display text-h4 font-semibold tracking-tight text-ink"
          >
            {site.brand.name}
          </a>
          <p className="mt-1.5 text-small text-muted">
            {site.contact.street}, {site.contact.city}, {site.contact.region}{' '}
            {site.contact.postalCode}
            <span className="mx-2 text-line" aria-hidden="true">
              ·
            </span>
            {site.contact.hours}
          </p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-small text-muted">
            <a href="#preview" className="hover:text-ink transition-colors duration-150">
              Finish Preview
            </a>
            <a href="#services" className="hover:text-ink transition-colors duration-150">
              Services
            </a>
            <a href="#case-log" className="hover:text-ink transition-colors duration-150">
              Case Log
            </a>
            <a href="#book" className="hover:text-ink transition-colors duration-150">
              Book Bay
            </a>
          </nav>
          <p className="text-micro text-muted">
            © {year} {site.brand.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
