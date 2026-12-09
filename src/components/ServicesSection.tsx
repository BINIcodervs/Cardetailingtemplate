import { site, type Language, type ServiceId, type VehicleSizeId } from '@/config/site';
import { getCopy } from '@/lib/i18n';
import { studioMedia } from '@/lib/media';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  lang: Language;
  vehicleSize: VehicleSizeId;
  onVehicleSizeChange: (size: VehicleSizeId) => void;
  selectedServices: ServiceId[];
  onToggleService: (serviceId: ServiceId) => void;
  onJumpToBooking: (serviceId: ServiceId) => void;
}

const formatUsd = (amount: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.round(amount / 10) * 10);

export function ServicesSection({
  lang,
  vehicleSize,
  onVehicleSizeChange,
  selectedServices,
  onToggleService,
  onJumpToBooking,
}: ServicesSectionProps) {
  const copy = getCopy(lang);
  const activeSizeOption =
    site.vehicleSizes.find((s) => s.id === vehicleSize) ?? site.vehicleSizes[0];

  const [correction, ppf, ceramic, interior] = site.services;

  return (
    <section id="services" className="border-b border-line bg-bg scroll-mt-16">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:py-28">
        {/* Header & Interactive Vehicle Class Price Calculator */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-small text-muted">
              {copy.services.eyebrowLeft}
              <span className="mx-2 text-line" aria-hidden="true">
                ·
              </span>
              {copy.services.eyebrowRight}
            </p>
            <h2 className="mt-2 font-display text-h2 font-semibold text-ink">
              {copy.services.heading}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div
              role="group"
              aria-label={copy.services.vehicleClassAria}
              className="inline-flex flex-wrap items-center gap-1 rounded border border-line bg-surface p-1"
            >
              {site.vehicleSizes.map((option) => {
                const active = option.id === vehicleSize;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onVehicleSizeChange(option.id)}
                    className={`h-10 rounded-sm px-3.5 text-small font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {option.label[lang]}
                  </button>
                );
              })}
            </div>
            <p className="text-micro text-muted">
              {copy.services.examplesPrefix}
              {activeSizeOption.examples[lang]}
            </p>
          </div>
        </div>

        {/* Asymmetric 12-column editorial bento layout */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01. Multi-Stage Paint Correction — Col span 5 */}
          <article className="lg:col-span-5 flex flex-col justify-between rounded border border-line bg-surface p-6 sm:p-8">
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                <h3 className="font-display text-h3 font-semibold text-ink">
                  {correction.number}. {correction.title[lang]}
                </h3>
                <span className="font-mono text-h4 font-medium tabular-nums text-accent whitespace-nowrap shrink-0">
                  {formatUsd(correction.basePrice * activeSizeOption.multiplier)}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-micro font-mono text-muted">
                <span>{correction.turnaround[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{correction.warranty[lang]}</span>
              </div>

              <p className="mt-4 text-body text-ink/85">{correction.summary[lang]}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-small text-muted">
                {correction.deliverables[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-line">
              <button
                type="button"
                onClick={() => onToggleService(correction.id)}
                className={`inline-flex h-10 items-center justify-center rounded px-4 text-small font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  selectedServices.includes(correction.id)
                    ? 'bg-accent text-on-accent'
                    : 'border border-line text-ink hover:border-ink/40'
                }`}
              >
                {selectedServices.includes(correction.id)
                  ? copy.services.includedBtn
                  : copy.services.addBtn}
              </button>
              <button
                type="button"
                onClick={() => onJumpToBooking(correction.id)}
                className="inline-flex h-10 items-center px-2 text-small text-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink"
              >
                {copy.services.bookServiceBtn}
              </button>
            </div>
          </article>

          {/* 02. Paint Protection Film — Col span 7 with documentary photography */}
          <article className="lg:col-span-7 grid grid-cols-1 overflow-hidden rounded border border-line bg-surface md:grid-cols-12">
            <div className="md:col-span-5 relative min-h-[240px] border-b border-line md:border-b-0 md:border-r">
              <StudioImage
                src={studioMedia.ppf}
                alt={site.images.ppf.alt[lang]}
                className="h-full w-full object-cover"
                fallbackLabel={copy.services.ppfFallback}
              />
            </div>

            <div className="md:col-span-7 flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                  <h3 className="font-display text-h3 font-semibold text-ink">
                    {ppf.number}. {ppf.title[lang]}
                  </h3>
                  <span className="font-mono text-h4 font-medium tabular-nums text-accent whitespace-nowrap shrink-0">
                    {formatUsd(ppf.basePrice * activeSizeOption.multiplier)}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-micro font-mono text-muted">
                  <span>{ppf.turnaround[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ppf.warranty[lang]}</span>
                </div>

                <p className="mt-4 text-body text-ink/85">{ppf.summary[lang]}</p>

                <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-small text-muted">
                  {ppf.deliverables[lang].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-line">
                <button
                  type="button"
                  onClick={() => onToggleService(ppf.id)}
                  className={`inline-flex h-10 items-center justify-center rounded px-4 text-small font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    selectedServices.includes(ppf.id)
                      ? 'bg-accent text-on-accent'
                      : 'border border-line text-ink hover:border-ink/40'
                  }`}
                >
                  {selectedServices.includes(ppf.id)
                    ? copy.services.includedBtn
                    : copy.services.addBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToBooking(ppf.id)}
                  className="inline-flex h-10 items-center px-2 text-small text-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink"
                >
                  {copy.services.bookServiceBtn}
                </button>
              </div>
            </div>
          </article>

          {/* 03. SiO₂ Ceramic Coating — Col span 6 */}
          <article className="lg:col-span-6 flex flex-col justify-between rounded border border-line bg-surface p-6 sm:p-8">
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                <h3 className="font-display text-h3 font-semibold text-ink">
                  {ceramic.number}. {ceramic.title[lang]}
                </h3>
                <span className="font-mono text-h4 font-medium tabular-nums text-accent whitespace-nowrap shrink-0">
                  {formatUsd(ceramic.basePrice * activeSizeOption.multiplier)}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-micro font-mono text-muted">
                <span>{ceramic.turnaround[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{ceramic.warranty[lang]}</span>
              </div>

              <p className="mt-4 text-body text-ink/85">{ceramic.summary[lang]}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-small text-muted">
                {ceramic.deliverables[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-line">
              <button
                type="button"
                onClick={() => onToggleService(ceramic.id)}
                className={`inline-flex h-10 items-center justify-center rounded px-4 text-small font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  selectedServices.includes(ceramic.id)
                    ? 'bg-accent text-on-accent'
                    : 'border border-line text-ink hover:border-ink/40'
                }`}
              >
                {selectedServices.includes(ceramic.id)
                  ? copy.services.includedBtn
                  : copy.services.addBtn}
              </button>
              <button
                type="button"
                onClick={() => onJumpToBooking(ceramic.id)}
                className="inline-flex h-10 items-center px-2 text-small text-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink"
              >
                {copy.services.bookServiceBtn}
              </button>
            </div>
          </article>

          {/* 04. Interior Material Restoration — Col span 6 with cockpit photography */}
          <article className="lg:col-span-6 grid grid-cols-1 overflow-hidden rounded border border-line bg-surface sm:grid-cols-12">
            <div className="sm:col-span-5 relative min-h-[220px] border-b border-line sm:border-b-0 sm:border-r">
              <StudioImage
                src={studioMedia.interior}
                alt={site.images.interior.alt[lang]}
                className="h-full w-full object-cover"
                fallbackLabel={copy.services.interiorFallback}
              />
            </div>

            <div className="sm:col-span-7 flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                  <h3 className="font-display text-h4 font-semibold text-ink">
                    {interior.number}. {interior.title[lang]}
                  </h3>
                  <span className="font-mono text-h4 font-medium tabular-nums text-accent whitespace-nowrap shrink-0">
                    {formatUsd(interior.basePrice * activeSizeOption.multiplier)}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-micro font-mono text-muted">
                  <span>{interior.turnaround[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{interior.warranty[lang]}</span>
                </div>

                <p className="mt-4 text-small text-ink/85">{interior.summary[lang]}</p>

                <ul className="mt-5 space-y-2 border-t border-line pt-4 text-small text-muted">
                  {interior.deliverables[lang].slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-line">
                <button
                  type="button"
                  onClick={() => onToggleService(interior.id)}
                  className={`inline-flex h-10 items-center justify-center rounded px-4 text-small font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    selectedServices.includes(interior.id)
                      ? 'bg-accent text-on-accent'
                      : 'border border-line text-ink hover:border-ink/40'
                  }`}
                >
                  {selectedServices.includes(interior.id)
                    ? copy.services.includedBtn
                    : copy.services.addBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToBooking(interior.id)}
                  className="inline-flex h-10 items-center px-2 text-small text-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink"
                >
                  {copy.services.bookServiceBtn}
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
