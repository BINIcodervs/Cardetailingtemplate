import { site, type Language } from '@/config/site';
import { getCopy } from '@/lib/i18n';
import { LanguageSwitch } from './LanguageSwitch';

interface FooterProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
}

export function Footer({ lang, onLangChange }: FooterProps) {
  const year = new Date().getFullYear();
  const copy = getCopy(lang);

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
            {site.contact.hours[lang]}
          </p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <div className="flex flex-wrap items-center gap-6">
            <nav
              aria-label={copy.nav.footerAria}
              className="flex flex-wrap items-center gap-6 text-small text-muted"
            >
              <a href="#preview" className="hover:text-ink transition-colors duration-150">
                {copy.nav.preview}
              </a>
              <a href="#services" className="hover:text-ink transition-colors duration-150">
                {copy.nav.services}
              </a>
              <a href="#case-log" className="hover:text-ink transition-colors duration-150">
                {copy.nav.caseLog}
              </a>
              <a href="#book" className="hover:text-ink transition-colors duration-150">
                {copy.nav.bookBay}
              </a>
            </nav>

            <LanguageSwitch lang={lang} onChange={onLangChange} variant="subtle" />
          </div>

          <p className="text-micro text-muted">
            © {year} {site.brand.name}. {copy.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
