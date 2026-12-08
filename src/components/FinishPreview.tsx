import { useState } from 'react';
import { site, type ServiceId } from '@/config/site';
import { studioMedia } from '@/lib/media';
import { StudioImage } from './StudioImage';

interface FinishPreviewProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function FinishPreview({ onSelectService }: FinishPreviewProps) {
  const [stageIndex, setStageIndex] = useState(1); // Default to Stage 2 Paint Correction
  const [splitPercent, setSplitPercent] = useState(site.finishStages[1].defaultSlider);

  const activeStage = site.finishStages[stageIndex];

  const handleStageChange = (index: number) => {
    setStageIndex(index);
    setSplitPercent(site.finishStages[index].defaultSlider);
  };

  return (
    <section
      id="preview"
      className="on-paper border-b border-paper-line bg-paper text-paper-ink scroll-mt-16"
    >
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:py-28">
        {/* Section header + interactive stage selector */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-small text-paper-muted">
              Optical inspection preview
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              5000K CRI-97 bay lamp
            </p>
            <h2 className="mt-2 font-display text-h2 font-semibold text-paper-ink">
              See what multi-stage leveling removes under direct light.
            </h2>
          </div>

          {/* Interactive segmented control for finish stage */}
          <div
            role="tablist"
            aria-label="Select finish stage"
            className="inline-flex flex-wrap items-center gap-1 rounded border border-paper-line bg-paper p-1"
          >
            {site.finishStages.map((stage, idx) => {
              const isSelected = idx === stageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleStageChange(idx)}
                  className={`h-10 rounded-sm px-3.5 text-small font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-paper-ink text-paper'
                      : 'text-paper-muted hover:text-paper-ink'
                  }`}
                >
                  {stage.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Before/After Comparator + Documented Panel Specs */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive split comparator */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded border border-paper-line bg-bg select-none">
              {/* Base layer: After correction */}
              <StudioImage
                src={studioMedia.after}
                alt={site.images.after.alt}
                className="h-full w-full object-cover"
                style={{ filter: activeStage.afterFilter }}
                fallbackLabel="Corrected & Ceramic-Coated Finish"
              />

              {/* Clipped overlay: Before correction (raw arrival) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
              >
                <StudioImage
                  src={studioMedia.before}
                  alt={site.images.before.alt}
                  className="h-full w-full object-cover"
                  style={{ filter: activeStage.beforeFilter }}
                  fallbackLabel="Uncorrected Arrival Clearcoat"
                />
              </div>

              {/* Clean dark corner captions with contrast scrim */}
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-bg/80 to-transparent px-4 py-3 text-micro font-mono text-ink">
                <span>Before · Arrival condition</span>
                <span>After · {activeStage.label}</span>
              </div>

              {/* Vertical hairline divider & handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-10 w-px bg-ink/90"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-ink/80 bg-bg/90 text-ink shadow-sm">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Full-area accessible range input for mouse, touch, and keyboard control */}
              <input
                type="range"
                min={8}
                max={92}
                value={splitPercent}
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                aria-label="Drag to compare before arrival condition and after paint correction"
                className="compare-range absolute inset-0 z-20 h-full w-full"
              />
            </div>

            {/* Quick view presets + split indicator */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-small text-paper-muted">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSplitPercent(88)}
                  className="h-9 rounded-sm border border-paper-line px-3 text-micro font-medium text-paper-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-paper-ink hover:text-paper"
                >
                  Inspect Arrival
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(50)}
                  className="h-9 rounded-sm border border-paper-line px-3 text-micro font-medium text-paper-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-paper-ink hover:text-paper"
                >
                  50 / 50 Split
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(12)}
                  className="h-9 rounded-sm border border-paper-line px-3 text-micro font-medium text-paper-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-paper-ink hover:text-paper"
                >
                  Inspect Corrected
                </button>
              </div>
              <span className="font-mono text-micro tabular-nums">
                Split position: {splitPercent}% before / {100 - splitPercent}% corrected
              </span>
            </div>
          </div>

          {/* Right column: Stage specifications & action */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded border border-paper-line p-6 sm:p-8">
            <div>
              <h3 className="font-display text-h3 font-semibold text-paper-ink">
                {activeStage.label}
              </h3>
              <p className="mt-3 text-body text-paper-muted">{activeStage.summary}</p>

              <dl className="mt-8 divide-y divide-paper-line border-t border-b border-paper-line">
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-small text-paper-muted">Defect removal</dt>
                  <dd className="font-mono text-small font-medium tabular-nums text-paper-ink text-right">
                    {activeStage.defectRemoval}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-small text-paper-muted">Measured gloss</dt>
                  <dd className="font-mono text-small font-medium tabular-nums text-paper-ink text-right">
                    {activeStage.glossReading}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-small text-paper-muted">Film / clearcoat</dt>
                  <dd className="font-mono text-small font-medium tabular-nums text-paper-ink text-right">
                    {activeStage.clearcoatDelta}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-small text-paper-muted">Bay turnaround</dt>
                  <dd className="font-mono text-small font-medium tabular-nums text-paper-ink text-right">
                    {activeStage.bayTime}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectService(activeStage.serviceId)}
                className="inline-flex h-12 w-full items-center justify-center rounded bg-paper-ink px-5 text-small font-semibold text-paper whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
              >
                Use this stage in estimate
              </button>
              <p className="mt-3 text-micro text-paper-muted">
                Every vehicle receives a panel-by-panel ultrasonic micron gauge sheet before polishing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
