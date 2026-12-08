import { useRef, useState } from 'react';
import type { ServiceId, VehicleSizeId } from '@/config/site';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { FinishPreview } from '@/components/FinishPreview';
import { ServicesSection } from '@/components/ServicesSection';
import { CaseLogSection } from '@/components/CaseLogSection';
import { BookingSection } from '@/components/BookingSection';
import { Footer } from '@/components/Footer';

export function App() {
  const [vehicleSize, setVehicleSize] = useState<VehicleSizeId>('coupe');
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['correction']);
  const bookingInputRef = useRef<HTMLInputElement>(null);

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
        Skip to content
      </a>

      <Header onBookClick={scrollToBooking} />

      <main id="main-content">
        <Hero onBookClick={scrollToBooking} />
        <FinishPreview onSelectService={handleSelectAndJump} />
        <ServicesSection
          vehicleSize={vehicleSize}
          onVehicleSizeChange={setVehicleSize}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onJumpToBooking={handleSelectAndJump}
        />
        <CaseLogSection />
        <BookingSection
          vehicleSize={vehicleSize}
          onVehicleSizeChange={setVehicleSize}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          formInputRef={bookingInputRef}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
