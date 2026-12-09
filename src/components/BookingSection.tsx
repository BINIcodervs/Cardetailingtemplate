import { useEffect, useMemo, useState, type RefObject } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { site, type Language, type ServiceId, type VehicleSizeId } from '@/config/site';
import { getCopy } from '@/lib/i18n';

const STORAGE_KEY = 'northline_last_booking_v1';

type DropoffWindow = 'next-bay' | 'two-weeks' | 'next-month' | 'new-delivery';

interface BookingFormValues {
  fullName: string;
  email: string;
  phone: string;
  vehicle: string;
  dropoffWindow: DropoffWindow;
  notes?: string;
}

interface SavedSubmission extends BookingFormValues {
  referenceId: string;
  vehicleSize: VehicleSizeId;
  services: ServiceId[];
  estimatedTotal: number;
  submittedAt: string;
}

interface BookingSectionProps {
  lang: Language;
  vehicleSize: VehicleSizeId;
  onVehicleSizeChange: (size: VehicleSizeId) => void;
  selectedServices: ServiceId[];
  onToggleService: (serviceId: ServiceId) => void;
  formInputRef: RefObject<HTMLInputElement>;
}

const formatUsd = (amount: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.round(amount / 10) * 10);

export function BookingSection({
  lang,
  vehicleSize,
  onVehicleSizeChange,
  selectedServices,
  onToggleService,
  formInputRef,
}: BookingSectionProps) {
  const [serviceError, setServiceError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<SavedSubmission | null>(null);
  const [savedNotice, setSavedNotice] = useState<SavedSubmission | null>(null);

  const copy = getCopy(lang);

  const bookingSchema = useMemo(
    () =>
      z.object({
        fullName: z.string().trim().min(2, copy.booking.validation.fullName),
        email: z.string().trim().email(copy.booking.validation.email),
        phone: z
          .string()
          .trim()
          .min(7, copy.booking.validation.phoneMin)
          .regex(/^[0-9+().\-\s]{7,20}$/, copy.booking.validation.phoneInvalid),
        vehicle: z.string().trim().min(3, copy.booking.validation.vehicle),
        dropoffWindow: z.enum(['next-bay', 'two-weeks', 'next-month', 'new-delivery']),
        notes: z.string().max(600, copy.booking.validation.notes).optional(),
      }),
    [copy],
  );

  const dropoffOptions: { value: DropoffWindow; label: string }[] = [
    { value: 'next-bay', label: copy.booking.dropoffOptions['next-bay'] },
    { value: 'two-weeks', label: copy.booking.dropoffOptions['two-weeks'] },
    { value: 'next-month', label: copy.booking.dropoffOptions['next-month'] },
    { value: 'new-delivery', label: copy.booking.dropoffOptions['new-delivery'] },
  ];

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedSubmission;
        if (parsed?.referenceId && parsed?.vehicle) {
          setSavedNotice(parsed);
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      vehicle: '',
      dropoffWindow: 'next-bay',
      notes: '',
    },
  });

  const activeSize =
    site.vehicleSizes.find((s) => s.id === vehicleSize) ?? site.vehicleSizes[0];

  const estimatedTotal = site.services
    .filter((svc) => selectedServices.includes(svc.id))
    .reduce((sum, svc) => sum + svc.basePrice * activeSize.multiplier, 0);

  const onSubmit = (values: BookingFormValues) => {
    if (selectedServices.length === 0) {
      setServiceError(copy.booking.selectServiceError);
      return;
    }
    setServiceError(null);

    const refNumber = `NL-${new Date().getFullYear().toString().slice(-2)}${Math.floor(
      1000 + Math.random() * 9000,
    )}`;

    const record: SavedSubmission = {
      ...values,
      referenceId: refNumber,
      vehicleSize,
      services: [...selectedServices],
      estimatedTotal,
      submittedAt: new Date().toLocaleDateString(site.locales[lang], {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage write errors
    }

    setSubmission(record);
    setSavedNotice(record);
  };

  const { ref: vehicleRegisterRef, ...vehicleRegisterProps } = register('vehicle');

  return (
    <section id="studio" className="bg-bg scroll-mt-16">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Studio Cadence & Ballard Bay Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-small text-muted">
                {copy.booking.eyebrowLeft}
                <span className="mx-2 text-line" aria-hidden="true">
                  ·
                </span>
                {copy.booking.eyebrowRight}
              </p>
              <h2 className="mt-2 font-display text-h2 font-semibold text-ink">
                {copy.booking.heading}
              </h2>

              <ol className="mt-8 divide-y divide-line border-t border-b border-line">
                {site.processSteps.map((step) => (
                  <li key={step.number} className="py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-small font-medium tabular-nums text-accent">
                        {step.number}.
                      </span>
                      <h3 className="font-display text-h4 font-semibold text-ink">
                        {step.title[lang]}
                      </h3>
                    </div>
                    <p className="mt-2 pl-7 text-small text-muted leading-relaxed">
                      {step.detail[lang]}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Direct studio location & contact block */}
            <div className="mt-10 rounded border border-line bg-surface p-6">
              <h3 className="font-display text-h4 font-semibold text-ink">
                {copy.booking.bayTitle}
              </h3>
              <dl className="mt-4 space-y-2.5 text-small">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-muted">{copy.booking.addressLabel}</dt>
                  <dd className="text-ink">
                    {site.contact.street}, {site.contact.city}, {site.contact.region}{' '}
                    {site.contact.postalCode}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-muted">{copy.booking.hoursLabel}</dt>
                  <dd className="text-ink">{site.contact.hours[lang]}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-muted">{copy.booking.phoneLabel}</dt>
                  <dd>
                    <a
                      href={site.contact.phoneHref}
                      className="font-mono tabular-nums text-ink underline decoration-line underline-offset-4 hover:text-accent"
                    >
                      {site.contact.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-muted">{copy.booking.emailLabel}</dt>
                  <dd>
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="text-ink underline decoration-line underline-offset-4 hover:text-accent"
                    >
                      {site.contact.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Interactive Validated Booking & Estimate Form */}
          <div
            id="book"
            className="lg:col-span-7 scroll-mt-24 rounded border border-line bg-surface p-6 sm:p-8 lg:p-10"
          >
            {submission ? (
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-mono text-small text-accent tabular-nums">
                    {copy.booking.confirmation.eyebrowPrefix} {submission.referenceId}
                  </p>
                  <h3 className="mt-2 font-display text-h2 font-semibold text-ink">
                    {copy.booking.confirmation.headingPrefix} {submission.vehicle}.
                  </h3>
                  <p className="mt-4 text-body text-muted">
                    {copy.booking.confirmation.body}
                  </p>

                  <dl className="mt-8 divide-y divide-line border-t border-b border-line text-small">
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted">{copy.booking.confirmation.owner}</dt>
                      <dd className="text-ink text-right">
                        {submission.fullName} · {submission.email}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted">{copy.booking.confirmation.vehicleClass}</dt>
                      <dd className="text-ink text-right">
                        {site.vehicleSizes.find((s) => s.id === submission.vehicleSize)?.label[lang]}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted">{copy.booking.confirmation.disciplines}</dt>
                      <dd className="text-ink text-right">
                        {site.services
                          .filter((s) => submission.services.includes(s.id))
                          .map((s) => s.shortTitle[lang])
                          .join(', ')}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted">{copy.booking.confirmation.dropoff}</dt>
                      <dd className="text-ink text-right">
                        {
                          dropoffOptions.find((d) => d.value === submission.dropoffWindow)
                            ?.label
                        }
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted">{copy.booking.confirmation.total}</dt>
                      <dd className="font-mono text-h4 font-medium tabular-nums text-accent">
                        {formatUsd(submission.estimatedTotal)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmission(null);
                      reset();
                    }}
                    className="inline-flex h-11 items-center justify-center rounded border border-line px-5 text-small font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-ink/50"
                  >
                    {copy.booking.confirmation.anotherBtn}
                  </button>
                  <a
                    href={site.contact.phoneHref}
                    className="inline-flex h-11 items-center px-2 text-small text-muted hover:text-ink"
                  >
                    {copy.booking.confirmation.callEarlierPrefix} {site.contact.phone}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                <div className="border-b border-line pb-5">
                  <h3 className="font-display text-h3 font-semibold text-ink">
                    {copy.booking.formHeading}
                  </h3>
                  <p className="mt-1.5 text-small text-muted">
                    {copy.booking.formSubheading}
                  </p>

                  {savedNotice && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded border border-line bg-bg px-4 py-3 text-micro text-muted">
                      <span>
                        {copy.booking.savedPrefix}{' '}
                        <strong className="text-ink">{savedNotice.vehicle}</strong> (
                        {savedNotice.referenceId} · {savedNotice.submittedAt})
                      </span>
                      <button
                        type="button"
                        onClick={() => setSubmission(savedNotice)}
                        className="font-medium text-accent underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        {copy.booking.viewSummary}
                      </button>
                    </div>
                  )}
                </div>

                {/* Vehicle Class Selector */}
                <div>
                  <span className="block text-small font-medium text-ink">
                    {copy.booking.vehicleClassLabel}
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {site.vehicleSizes.map((option) => {
                      const active = option.id === vehicleSize;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onVehicleSizeChange(option.id)}
                          className={`flex h-11 items-center justify-center rounded border px-3 text-small font-medium whitespace-nowrap transition-colors duration-150 ${
                            active
                              ? 'border-accent bg-accent/15 text-ink'
                              : 'border-line bg-bg text-muted hover:text-ink'
                          }`}
                        >
                          {option.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Disciplines Selection */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="block text-small font-medium text-ink">
                      {copy.booking.servicesLabel}
                    </span>
                    <span className="text-micro text-muted">{copy.booking.selectHint}</span>
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {site.services.map((service) => {
                      const checked = selectedServices.includes(service.id);
                      const adjusted = service.basePrice * activeSize.multiplier;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          aria-pressed={checked}
                          onClick={() => {
                            onToggleService(service.id);
                            setServiceError(null);
                          }}
                          className={`flex items-center justify-between gap-3 rounded border px-4 py-3 text-left transition-colors duration-150 ${
                            checked
                              ? 'border-accent bg-accent/15 text-ink'
                              : 'border-line bg-bg text-muted hover:text-ink'
                          }`}
                        >
                          <span className="text-small font-medium truncate">
                            {service.shortTitle[lang]}
                          </span>
                          <span className="font-mono text-small tabular-nums whitespace-nowrap shrink-0">
                            {formatUsd(adjusted)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {serviceError && (
                    <p role="alert" className="mt-2 text-micro text-accent">
                      {serviceError}
                    </p>
                  )}
                </div>

                {/* Vehicle & Timing */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-small font-medium text-ink"
                    >
                      {copy.booking.vehicleLabel}
                    </label>
                    <input
                      id="booking-vehicle"
                      type="text"
                      placeholder={copy.booking.vehiclePlaceholder}
                      aria-invalid={Boolean(errors.vehicle)}
                      {...vehicleRegisterProps}
                      ref={(el) => {
                        vehicleRegisterRef(el);
                        (formInputRef as { current: HTMLInputElement | null }).current = el;
                      }}
                      className="mt-2 h-11 w-full rounded border border-line bg-bg px-3.5 text-small text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {errors.vehicle && (
                      <p role="alert" className="mt-1.5 text-micro text-accent">
                        {errors.vehicle.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-window"
                      className="block text-small font-medium text-ink"
                    >
                      {copy.booking.dropoffLabel}
                    </label>
                    <select
                      id="booking-window"
                      {...register('dropoffWindow')}
                      className="mt-2 h-11 w-full rounded border border-line bg-bg px-3.5 text-small text-ink focus:border-accent focus:outline-none"
                    >
                      {dropoffOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact fields */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-small font-medium text-ink"
                    >
                      {copy.booking.fullNameLabel}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      autoComplete="name"
                      placeholder={copy.booking.fullNamePlaceholder}
                      aria-invalid={Boolean(errors.fullName)}
                      {...register('fullName')}
                      className="mt-2 h-11 w-full rounded border border-line bg-bg px-3.5 text-small text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-micro text-accent">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-small font-medium text-ink"
                    >
                      {copy.booking.emailLabel}
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      autoComplete="email"
                      placeholder={copy.booking.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      {...register('email')}
                      className="mt-2 h-11 w-full rounded border border-line bg-bg px-3.5 text-small text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-micro text-accent">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-small font-medium text-ink"
                    >
                      {copy.booking.phoneLabelForm}
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder={copy.booking.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      {...register('phone')}
                      className="mt-2 h-11 w-full rounded border border-line bg-bg px-3.5 text-small text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-micro text-accent">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Paint notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-small font-medium text-ink"
                  >
                    {copy.booking.notesLabel}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder={copy.booking.notesPlaceholder}
                    {...register('notes')}
                    className="mt-2 w-full rounded border border-line bg-bg px-3.5 py-2.5 text-small text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                  {errors.notes && (
                    <p role="alert" className="mt-1.5 text-micro text-accent">
                      {errors.notes.message}
                    </p>
                  )}
                </div>

                {/* Live estimate bar & primary submit */}
                <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-micro text-muted">
                      {copy.booking.estimateLabelPrefix} ({activeSize.label[lang]})
                    </div>
                    <div className="mt-0.5 font-mono text-h3 font-medium tabular-nums text-ink">
                      {selectedServices.length > 0 ? formatUsd(estimatedTotal) : '$0'}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-12 items-center justify-center rounded bg-accent px-7 text-small font-semibold text-on-accent whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 disabled:opacity-60"
                  >
                    {copy.booking.submitBtn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
