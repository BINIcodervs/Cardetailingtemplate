import { site, type Language } from '@/config/site';
import { getCopy } from '@/lib/i18n';
import { studioMedia } from '@/lib/media';
import { StudioImage } from './StudioImage';
import { LanguageSwitch } from './LanguageSwitch';

interface HeroProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  onBookClick: () => void;
}

export function Hero({ lang, onLangChange, onBookClick }: HeroProps) {
  const copy = getCopy(lang);

  return (
    <section id="top" className="relative overflow-hidden border-b border-line bg-bg">
      {/* Full-bleed studio bay backdrop with measured contrast scrim */}
      <div className="relative min-h-[580px] lg:min-h-[680px] flex flex-col justify-between">
        <div className="absolute inset-0">
          <StudioImage
            src={studioMedia.hero}
            alt={site.images.hero.alt[lang]}
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
            fallbackLabel={copy.hero.bayFallback}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-bg via-bg/65 to-bg/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-bg/85 via-bg/35 to-transparent"
          />
        </div>

        {/* Above-the-fold studio location & language switch bar */}
        <div className="relative mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-4 px-5 pt-6 sm:px-8">
          <p className="text-small text-ink/80">
            <span>{site.brand.name}</span>
            <span className="mx-2 text-line" aria-hidden="true">
              ·
            </span>
            <span>
              {site.brand.neighborhood[lang]}, {site.brand.city}
            </span>
          </p>

          <LanguageSwitch lang={lang} onChange={onLangChange} variant="dark" />
        </div>

        {/* Hero Copy */}
        <div className="relative mx-auto w-full max-w-page px-5 pt-16 pb-12 sm:px-8 lg:pt-24 lg:pb-16">
          <h1 className="max-w-3xl font-display text-h1 font-semibold text-ink">
            {copy.hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-lead text-ink/85 leading-relaxed">
            {copy.hero.lead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex h-12 items-center justify-center rounded bg-accent px-6 text-small font-semibold text-on-accent whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
            >
              {copy.hero.primaryCta}
            </button>

            <a
              href="#preview"
              className="inline-flex h-12 items-center gap-2 text-small font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-accent"
            >
              <span>{copy.hero.secondaryLink}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Full-width proof strip below the hero visual */}
      <div className="border-t border-line bg-bg">
        <div className="mx-auto grid max-w-page grid-cols-2 divide-y divide-line sm:grid-cols-4 sm:divide-y-0 sm:divide-x px-5 sm:px-8">
          {site.heroStats.map((stat) => (
            <div key={stat.label.en} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div className="font-mono text-h4 font-medium tabular-nums text-ink">
                {stat.value[lang]}
              </div>
              <div className="mt-1 text-small text-muted">{stat.label[lang]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
