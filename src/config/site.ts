export type Language = 'en';

export type VehicleSizeId = 'coupe' | 'suv' | 'truck';

export type ServiceId = 'correction' | 'ppf' | 'ceramic' | 'interior';

export interface SiteTheme {
  bg: string;
  surface: string;
  hairline: string;
  text: string;
  muted: string;
  accent: string;
  onAccent: string;
  light: string;
  lightText: string;
  lightMuted: string;
  lightHairline: string;
  accentOnLight: string;
}

export interface VehicleSizeOption {
  id: VehicleSizeId;
  label: string;
  examples: string;
  multiplier: number;
}

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  basePrice: number;
  turnaround: string;
  warranty: string;
  deliverables: string[];
  featured?: boolean;
  imageKey?: 'ppf' | 'interior';
}

export interface FinishStage {
  id: string;
  serviceId: ServiceId;
  label: string;
  summary: string;
  defectRemoval: string;
  glossReading: string;
  clearcoatDelta: string;
  bayTime: string;
  defaultSlider: number;
  beforeFilter: string;
  afterFilter: string;
}

export interface CaseStudy {
  id: string;
  category: 'correction' | 'ppf' | 'ceramic';
  vehicle: string;
  paintFinish: string;
  workSummary: string;
  metrics: { label: string; value: string }[];
  bayHours: string;
  quote: {
    text: string;
    author: string;
    context: string;
  };
}

export const site = {
  defaultLanguage: 'en' as Language,
  locales: {
    en: 'en-US',
  } as Record<Language, string>,
  brand: {
    name: 'Northline Detail Studio',
    wordmark: 'Northline',
    city: 'Seattle, WA',
    neighborhood: 'Ballard Industrial District',
  },
  seo: {
    url: 'https://northlinedetail.com',
    title: {
      en: 'Northline Detail Studio — Paint Correction, PPF & Ceramic Coating',
    },
    description: {
      en: 'Appointment-only automotive paint correction, self-healing PPF, and ceramic coating studio in Ballard, Seattle. Ultrasonic micron readings documented on every panel.',
    },
  },
  theme: {
    bg: '#0E0F10',
    surface: '#16181B',
    hairline: '#26292E',
    text: '#EDEBE6',
    muted: '#9A9891',
    accent: '#C98A3A',
    onAccent: '#0E0F10',
    light: '#F3F1EC',
    lightText: '#111214',
    lightMuted: '#57585C',
    lightHairline: '#DAD6CD',
    accentOnLight: '#8E5814',
  } satisfies SiteTheme,
  images: {
    og: '/src/assets/images/hero_studio_bay_1796771308700.jpg',
    widths: [] as number[],
    hero: {
      src: '/src/assets/images/hero_studio_bay_1796771308700.jpg',
      alt: 'Dark metallic coupe parked under calibrated linear daylight LED bars inside Northline Detail Studio bay',
    },
    before: {
      src: '/src/assets/images/paint_correction_before_1796771309115.jpg',
      alt: 'Uncorrected jet-black hood panel under swirl-finder LED light showing wash marring and clearcoat haze',
    },
    after: {
      src: '/src/assets/images/paint_correction_after_1796771309329.jpg',
      alt: 'Multi-stage corrected and ceramic-coated jet-black hood showing distortion-free mirror clarity',
    },
    ppf: {
      src: '/src/assets/images/ppf_installation_detail_1796771311511.jpg',
      alt: 'Installer laying optically clear urethane paint protection film over a silver sports coupe front fender',
    },
    interior: {
      src: '/src/assets/images/interior_leather_craft_1796771310232.jpg',
      alt: 'Factory-matte conditioned Nappa leather seat bolster and Alcantara steering wheel cockpit',
    },
  },
  contact: {
    phone: '+1 (206) 555-0148',
    phoneHref: 'tel:+12065550148',
    email: 'bay@northlinedetail.com',
    street: '1420 NW Leary Way, Bay 4',
    city: 'Seattle',
    region: 'WA',
    postalCode: '98107',
    country: 'US',
    hours: 'Tue – Sat, 08:30 – 17:30 (By appointment)',
    latitude: 47.6659,
    longitude: -122.3756,
  },
  heroStats: [
    { value: '2 cars / wk', label: 'Controlled bay intake' },
    { value: '97 GU avg.', label: '60° post-correction gloss' },
    { value: '8.5 mil TPU', label: 'Self-healing film gauge' },
    { value: '10-year', label: 'Registered film warranty' },
  ],
  vehicleSizes: [
    {
      id: 'coupe',
      label: 'Coupe & Sedan',
      examples: '911, M3, Model 3, Taycan',
      multiplier: 1,
    },
    {
      id: 'suv',
      label: 'Crossover & SUV',
      examples: 'Macan, Cayenne, Defender, Rivian R1S',
      multiplier: 1.2,
    },
    {
      id: 'truck',
      label: 'Full-Size & Exotic',
      examples: 'G-Class, Range Rover, GT3 RS, Ferrari',
      multiplier: 1.35,
    },
  ] satisfies VehicleSizeOption[],
  finishStages: [
    {
      id: 'stage-1',
      serviceId: 'correction',
      label: 'Stage 1 Enhancement',
      summary:
        'Single-stage dual-action refinement tailored to newer clearcoats with light dealership wash marring and transport haze.',
      defectRemoval: '70–75% swirl reduction',
      glossReading: '88 GU (60° meter)',
      clearcoatDelta: '1.5–2.2 µm leveled',
      bayTime: '1.5 days in bay',
      defaultSlider: 52,
      beforeFilter: 'brightness(0.95) contrast(1.02)',
      afterFilter: 'brightness(0.98) contrast(1.03)',
    },
    {
      id: 'stage-2',
      serviceId: 'correction',
      label: 'Stage 2 Paint Correction',
      summary:
        'Heavy compounding followed by jeweling refinement to level deeper RIDS, acid etching, and rotary buffer trails before sealing.',
      defectRemoval: '90–95% defect removal',
      glossReading: '97 GU (60° meter)',
      clearcoatDelta: '3.5–4.8 µm leveled',
      bayTime: '3 days in bay',
      defaultSlider: 56,
      beforeFilter: 'brightness(0.96) contrast(1.04)',
      afterFilter: 'brightness(1.02) contrast(1.06)',
    },
    {
      id: 'full-shield',
      serviceId: 'ppf',
      label: 'Correction + Full Front PPF',
      summary:
        'Stage 2 clearcoat correction paired with tucked-edge 8.5 mil self-healing urethane film across high-impact front panels and SiO₂ topcoat.',
      defectRemoval: '95% + stone-chip armor',
      glossReading: '98 GU optical clarity',
      clearcoatDelta: '+215 µm TPU film layer',
      bayTime: '5 days in bay',
      defaultSlider: 64,
      beforeFilter: 'brightness(0.94) contrast(1.04)',
      afterFilter: 'brightness(1.04) contrast(1.08)',
    },
  ] satisfies FinishStage[],
  services: [
    {
      id: 'correction',
      number: '01',
      title: 'Multi-Stage Paint Correction',
      shortTitle: 'Paint Correction',
      summary:
        'Ultrasonic thickness mapping across every metal panel followed by controlled compounding and jeweling under 5000K CRI-97 inspection lighting.',
      basePrice: 1350,
      turnaround: '2–3 days',
      warranty: 'Documented micron report',
      deliverables: [
        '48-point ultrasonic paint depth chart delivered at pickup',
        'Two-stage iron, tar, and clay decontamination wash',
        'Multi-step rotary and dual-action clearcoat leveling',
        'Panel wipe and optical gloss meter verification',
      ],
      featured: true,
    },
    {
      id: 'ppf',
      number: '02',
      title: 'Paint Protection Film (PPF)',
      shortTitle: 'Paint Protection Film',
      summary:
        'Custom-extended patterns plotted in-house and tucked around panel edges for invisible stone-chip defense on track cars and highway commuters.',
      basePrice: 2450,
      turnaround: '3–5 days',
      warranty: '10-year yellowing & lift',
      deliverables: [
        '8.5 mil optically clear or stealth satin urethane film',
        'Wrapped hood, fender, and mirror edges wherever geometry allows',
        'Zero blade-on-paint cutting — digital pattern adjustments only',
        'Complimentary 14-day post-cure edge inspection',
      ],
      featured: true,
      imageKey: 'ppf',
    },
    {
      id: 'ceramic',
      number: '03',
      title: 'SiO₂ Ceramic Coating',
      shortTitle: 'Ceramic Coating',
      summary:
        'Two-layer professional silicon dioxide matrix cured under short-wave infrared lamps for chemical resistance, UV stability, and effortless washing.',
      basePrice: 1100,
      turnaround: '2 days',
      warranty: '5-year annual checkup',
      deliverables: [
        'Two cross-linked base and topcoat SiO₂ layers on painted surfaces',
        'High-temp ceramic coating on wheel faces and brake calipers',
        'Hydrophobic glass sealant on windshield and side glass',
        'Infrared bay cure at 60°C for controlled solvent flash',
      ],
    },
    {
      id: 'interior',
      number: '04',
      title: 'Interior Material Restoration',
      shortTitle: 'Interior Restoration',
      summary:
        'Dry-vapor extraction and pH-neutral conditioning engineered to return glossy, worn Nappa leather and matted Alcantara to a dry factory-matte sheen.',
      basePrice: 540,
      turnaround: '1 day',
      warranty: 'Dye-transfer shield',
      deliverables: [
        'Dry steam sanitation of vents, seams, and switchgear crevices',
        'pH-neutral leather degreasing with zero-silicone matte conditioner',
        'Alcantara fiber lift and fluoropolymer stain protection',
        'Matte UV dressing for carbon, open-pore wood, and anodized trim',
      ],
      imageKey: 'interior',
    },
  ] satisfies ServiceItem[],
  caseStudies: [
    {
      id: '992-carrera-gts',
      category: 'correction',
      vehicle: '2024 Porsche 911 Carrera GTS',
      paintFinish: 'Jet Black Metallic',
      workSummary:
        'Dealer prep left heavy rotary holograms across the hood and rear quarters. Completed a 26-hour Stage 2 correction and dual-layer SiO₂ coating.',
      metrics: [
        { label: '60° Gloss Meter', value: '68 -> 97 GU' },
        { label: 'Clearcoat Removed', value: '3.8 µm avg.' },
        { label: 'Paint Depth Remaining', value: '124 µm avg.' },
      ],
      bayHours: '26 hrs',
      quote: {
        text: 'I received a printed micron map of every panel before pick-up. Under direct sun the hood looks like liquid black glass with zero haze.',
        author: 'Marcus Lindholm',
        context: 'Seattle · 992 Carrera GTS owner',
      },
    },
    {
      id: 'aston-vantage',
      category: 'ppf',
      vehicle: '2023 Aston Martin Vantage F1',
      paintFinish: 'Satin Aluminite Silver',
      workSummary:
        'Full-front stealth PPF with extended wrapped edges over clamshell hood, front bumper, rocker panels, and A-pillars ahead of Pacific Raceways track days.',
      metrics: [
        { label: 'Film Coverage', value: 'Full Front + Track' },
        { label: 'Film Gauge', value: '8.5 mil TPU' },
        { label: 'Edge Wrap Rate', value: '94% tucked' },
      ],
      bayHours: '34 hrs',
      quote: {
        text: 'You have to look within six inches to find a single seam line. After three track weekends in rain and gravel, the front splitter is unmarked.',
        author: 'Claire Takahashi',
        context: 'Bellevue · Vantage F1 owner',
      },
    },
    {
      id: 'bmw-m3-touring',
      category: 'ceramic',
      vehicle: '2025 BMW M3 Competition',
      paintFinish: 'Isle of Man Green',
      workSummary:
        'New-delivery decontamination, Stage 1 jeweling polish, full-body ceramic coating, wheel-off barrel coating, and matte interior leather protection.',
      metrics: [
        { label: 'Water Contact Angle', value: '114° measured' },
        { label: 'IR Cure Cycle', value: '60°C · 4 hrs' },
        { label: '60° Gloss Meter', value: '81 -> 96 GU' },
      ],
      bayHours: '19 hrs',
      quote: {
        text: 'Two winters of Seattle road film rinse straight off with a pre-wash foam. Brake dust wipes off the forged wheels without harsh acid cleaners.',
        author: 'Devon Patel',
        context: 'Queen Anne · G80 M3 owner',
      },
    },
  ] satisfies CaseStudy[],
  processSteps: [
    {
      number: '01',
      title: 'Intake & Ultrasonic Mapping',
      detail:
        'We inspect your vehicle together under 5000K lamps and log baseline paint depth in microns across every panel to catch prior resprays or thin edges.',
    },
    {
      number: '02',
      title: 'Multi-Stage Decon & Masking',
      detail:
        'Iron fallout removal, tar dissolution, pH-neutral snow foam, and low-tack masking of all rubber seals, matte badges, and trim edges.',
    },
    {
      number: '03',
      title: 'Controlled Bay Execution',
      detail:
        'Paint leveling, pattern-plotted PPF installation, or SiO₂ coating performed in our climate-stabilized, HEPA-filtered Ballard bay.',
    },
    {
      number: '04',
      title: 'Infrared Cure & Delivery Walkaround',
      detail:
        'Short-wave IR curing followed by a daylight verification walkaround, aftercare kit orientation, and a complimentary 14-day checkup.',
    },
  ],
} as const;
