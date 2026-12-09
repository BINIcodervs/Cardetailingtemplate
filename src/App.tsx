import { useEffect, useRef, useState } from 'react';
import { site, type Language, type ServiceId, type VehicleSizeId } from '@/config/site';
import { getCopy } from '@/lib/i18n';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { FinishPreview } from '@/components/FinishPreview';
import { ServicesSection } from '@/components/ServicesSection';
import { CaseLogSection } from '@/components/CaseLogSection';
import { BookingSection } from '@/components/BookingSection';
import { Footer } from '@/components/Footer';

const LANG_STORAGE_KEY = 'northline_lang_v1';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return site.defaultLanguage;
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'sq' || param === 'en') return param;
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'sq' || saved === 'en') return saved;
  } catch {
    // Ignore URL/storage access issues
  }
  return site.defaultLanguage;
}

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [vehicleSize, setVehicleSize] = useState<VehicleSizeId>('coupe');
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['correction']);
  const bookingInputRef = useRef<HTMLInputElement>(null);

  const copy = getCopy(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = site.seo.title[lang];
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write issues
    }
  }, [lang]);

  const scrollToBooking = () => {
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      bookingInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleToggleService = (serviceId: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  };

  const handleSelectAndJump = (serviceId: ServiceId) => {
    setSelectedServices((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-bg text-ink font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-small focus:font-semibold focus:text-on-accent"
      >
        {copy.skipToContent}
      </a>

      <Header lang={lang} onBookClick={scrollToBooking} />

      <main id="main-content">
        <Hero lang={lang} onLangChange={setLang} onBookClick={scrollToBooking} />
        <FinishPreview lang={lang} onSelectService={handleSelectAndJump} />
        <ServicesSection
          lang={lang}
          vehicleSize={vehicleSize}
          onVehicleSizeChange={setVehicleSize}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onJumpToBooking={handleSelectAndJump}
        />
        <CaseLogSection lang={lang} />
        <BookingSection
          lang={lang}
          vehicleSize={vehicleSize}
          onVehicleSizeChange={setVehicleSize}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          formInputRef={bookingInputRef}
        />
      </main>

      <Footer lang={lang} onLangChange={setLang} />
    </div>
  );
}

export default App;
