import { useState } from 'react';
import { site, type CaseStudy, type Language } from '@/config/site';
import { getCopy } from '@/lib/i18n';

type FilterId = 'all' | CaseStudy['category'];

interface CaseLogSectionProps {
  lang: Language;
}

export function CaseLogSection({ lang }: CaseLogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const copy = getCopy(lang);

  const filters: { id: FilterId; label: string }[] = [
    { id: 'all', label: copy.caseLog.filters.all },
    { id: 'correction', label: copy.caseLog.filters.correction },
    { id: 'ppf', label: copy.caseLog.filters.ppf },
    { id: 'ceramic', label: copy.caseLog.filters.ceramic },
  ];

  const visibleCases =
    activeFilter === 'all'
      ? site.caseStudies
      : site.caseStudies.filter((item) => item.category === activeFilter);

  return (
    <section id="case-log" className="border-b border-line bg-bg scroll-mt-16">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-small text-muted">
              {copy.caseLog.eyebrowLeft}
              <span className="mx-2 text-line" aria-hidden="true">
                ·
              </span>
              {copy.caseLog.eyebrowRight}
            </p>
            <h2 className="mt-2 font-display text-h2 font-semibold text-ink">
              {copy.caseLog.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={copy.caseLog.filterAria}
            className="inline-flex flex-wrap items-center gap-1 rounded border border-line bg-surface p-1"
          >
            {filters.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`h-10 rounded-sm px-3.5 text-small font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    selected ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {visibleCases.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col justify-between rounded border border-line bg-surface p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-micro font-mono text-muted">
                  <span>{entry.paintFinish[lang]}</span>
                  <span className="tabular-nums">
                    {entry.bayHours[lang]} {copy.caseLog.loggedSuffix}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-h4 font-semibold text-ink">
                  {entry.vehicle}
                </h3>

                <p className="mt-3 text-small text-muted leading-relaxed">
                  {entry.workSummary[lang]}
                </p>

                <dl className="mt-6 divide-y divide-line border-t border-b border-line">
                  {entry.metrics.map((metric) => (
                    <div
                      key={metric.label.en}
                      className="flex items-baseline justify-between gap-4 py-2.5"
                    >
                      <dt className="text-micro text-muted">{metric.label[lang]}</dt>
                      <dd className="font-mono text-small font-medium tabular-nums text-ink">
                        {metric.value[lang]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <blockquote className="mt-6 pt-1">
                <p className="text-small text-ink/90 leading-relaxed">
                  “{entry.quote.text[lang]}”
                </p>
                <footer className="mt-3 text-micro text-muted">
                  <span className="font-medium text-ink">{entry.quote.author}</span>
                  <span className="mx-1.5 text-line" aria-hidden="true">
                    ·
                  </span>
                  <span>{entry.quote.context[lang]}</span>
                </footer>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
