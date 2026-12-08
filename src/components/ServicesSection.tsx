import { site, type ServiceId, type VehicleSizeId } from '@/config/site';
import { studioMedia } from '@/lib/media';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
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
  vehicleSize,
  onVehicleSizeChange,
  selectedServices,
  onToggleService,
  onJumpToBooking,
}: ServicesSectionProps) {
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
              Core services
              <span className="mx-2 text-line" aria-hidden="true">
                ·
              </span>
              Transparent studio rate card
            </p>
            <h2 className="mt-2 font-display text-h2 font-semibold text-ink">
              Four disciplines. Zero rushed turnaround.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div
              role="group"
              aria-label="Vehicle size class"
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
                    {option.label}
                  </button>
                );
              })}
            </div>
            <p className="text-micro text-muted">
              Examples: {activeSizeOption.examples}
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
                  {correction.number}. {correction.title}
                </h3>
                <span className="font-mono text-h4 font-medium tabular-nums text-accent whitespace-nowrap shrink-0">
                  {formatUsd(correction.basePrice * activeSizeOption.multiplier)}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-micro font-mono text-muted">
                <span>{correction.turnaround}</span>
                <span aria-hidden="true">·</span>
                <span>{correction.warranty}</span>
              </div>

              <p className="mt-4 text-body text-ink/85">{correction.summary}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-small text-muted">
                {correction.deliverables.map((item) => (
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
                {selectedServices.includes(correction.id) ? 'Included in estimate' : 'Add to estimate'}
              </button>
              <button
                type="button"
                onClick={() => onJumpToBooking(correction.id)}
                className="inline-flex h-10 items-center px-2 text-small text-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink"
              >
                Book this service
              </button>
            </div>
          </article>

          {/* 02. Paint Protection Film — Col span 7 with documentary photography */}
          <article className="lg:col-span-7 grid grid-cols-1 overflow-hidden rounded border border-line bg-surface md:grid-cols-12">
            <div className="md:col-span-5 relative min-h-[240px] border-b border-line md:border-b-0 md:border-r">
              <StudioImage
                src={studioMedia.ppf}
                alt={site.images.ppf.alt}
                className="h-full w-full object-cover"
                fallbackLabel="Paint Protection Film Installation"
              />
            </div>

            <div className="md:col-span-7 flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                  <h3 className="font-display text-h3 font-semibold text-ink">
                    {ppf.number}. {ppf.title}
                  </h3>
                  <span className="font-mono text-h4 font-medium tabular-nums text-accent whitespace-nowrap shrink-0">
                    {formatUsd(ppf.basePrice * activeSizeOption.multiplier)}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-micro font-mono text-muted">
                  <span>{ppf.turnaround}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ppf.warranty}</span>
                </div>

                <p className="mt-4 text-body text-ink/85">{ppf.summary}</p>

                <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-small text-muted">
                  {ppf.deliverables.map((item) => (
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
                  {selectedServices.includes(ppf.id) ? 'Included in estimate' : 'Add to estimate'}
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToBooking(ppf.id)}
                  className="inline-flex h-10 items-center px-2 text-small text-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink"
                >
                  Book this service
                </button>
              </div>
            </div>
          </article>

          {/* 03. SiO₂ Ceramic Coating — Col span 6 */}
          <article className="lg:col-span-6 flex flex-col justify-between rounded border border-line bg-surface p-6 sm:p-8">
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                <h3 className="font-display text-h3 font-semibold text-ink">
                  {ceramic.number}. {ceramic.title}
                </h3>
                <span className="font-mono text-h4 font-medium tabular-nums text-accent whitespace-nowrap shrink-0">
                  {formatUsd(ceramic.basePrice * activeSizeOption.multiplier)}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-micro font-mono text-muted">
                <span>{ceramic.turnaround}</span>
                <span aria-hidden="true">·</span>
                <span>{ceramic.warranty}</span>
              </div>

              <p className="mt-4 text-body text-ink/85">{ceramic.summary}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-small text-muted">
                {ceramic.deliverables.map((item) => (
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
                {selectedServices.includes(ceramic.id) ? 'Included in estimate' : 'Add to estimate'}
              </button>
              <button
                type="button"
                onClick={() => onJumpToBooking(ceramic.id)}
                className="inline-flex h-10 items-center px-2 text-small text-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink"
              >
                Book this service
              </button>
            </div>
          </article>

          {/* 04. Interior Material Restoration — Col span 6 with cockpit photography */}
          <article className="lg:col-span-6 grid grid-cols-1 overflow-hidden rounded border border-line bg-surface sm:grid-cols-12">
            <div className="sm:col-span-5 relative min-h-[220px] border-b border-line sm:border-b-0 sm:border-r">
              <StudioImage
                src={studioMedia.interior}
                alt={site.images.interior.alt}
                className="h-full w-full object-cover"
                fallbackLabel="Matte Nappa Leather & Alcantara Restoration"
              />
            </div>

            <div className="sm:col-span-7 flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                  <h3 className="font-display text-h4 font-semibold text-ink">
                    {interior.number}. {interior.title}
                  </h3>
                  <span className="font-mono text-h4 font-medium tabular-nums text-accent whitespace-nowrap shrink-0">
                    {formatUsd(interior.basePrice * activeSizeOption.multiplier)}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-micro font-mono text-muted">
                  <span>{interior.turnaround}</span>
                  <span aria-hidden="true">·</span>
                  <span>{interior.warranty}</span>
                </div>

                <p className="mt-4 text-small text-ink/85">{interior.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-line pt-4 text-small text-muted">
                  {interior.deliverables.slice(0, 3).map((item) => (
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
                  {selectedServices.includes(interior.id) ? 'Included in estimate' : 'Add to estimate'}
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToBooking(interior.id)}
                  className="inline-flex h-10 items-center px-2 text-small text-muted whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink"
                >
                  Book this service
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
