export type Language = 'en' | 'sq';

export type LocalizedText = Record<Language, string>;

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
  label: LocalizedText;
  examples: LocalizedText;
  multiplier: number;
}

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  summary: LocalizedText;
  basePrice: number;
  turnaround: LocalizedText;
  warranty: LocalizedText;
  deliverables: Record<Language, string[]>;
  featured?: boolean;
  imageKey?: 'ppf' | 'interior';
}

export interface FinishStage {
  id: string;
  serviceId: ServiceId;
  label: LocalizedText;
  summary: LocalizedText;
  defectRemoval: LocalizedText;
  glossReading: LocalizedText;
  clearcoatDelta: LocalizedText;
  bayTime: LocalizedText;
  defaultSlider: number;
  beforeFilter: string;
  afterFilter: string;
}

export interface CaseStudy {
  id: string;
  category: 'correction' | 'ppf' | 'ceramic';
  vehicle: string;
  paintFinish: LocalizedText;
  workSummary: LocalizedText;
  metrics: { label: LocalizedText; value: LocalizedText }[];
  bayHours: LocalizedText;
  quote: {
    text: LocalizedText;
    author: string;
    context: LocalizedText;
  };
}

export const site = {
  defaultLanguage: 'en' as Language,
  locales: {
    en: 'en-US',
    sq: 'sq-AL',
  } as Record<Language, string>,
  brand: {
    name: 'Northline Detail Studio',
    wordmark: 'Northline',
    city: 'Seattle, WA',
    neighborhood: {
      en: 'Ballard Industrial District',
      sq: 'Zona Industriale Ballard',
    } satisfies LocalizedText,
  },
  seo: {
    url: 'https://northlinedetail.com',
    title: {
      en: 'Northline Detail Studio — Paint Correction, PPF & Ceramic Coating',
      sq: 'Northline Detail Studio — Korrigjim Boje, PPF & Veshje Qeramike',
    } satisfies LocalizedText,
    description: {
      en: 'Appointment-only automotive paint correction, self-healing PPF, and ceramic coating studio in Ballard, Seattle. Ultrasonic micron readings documented on every panel.',
      sq: 'Studio me takim paraprak për korrigjim boje, film mbrojtës vetë-shërues PPF dhe veshje qeramike në Ballard, Seattle. Matje tejzanore me mikronë të dokumentuara në çdo panel.',
    } satisfies LocalizedText,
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
      alt: {
        en: 'Dark metallic coupe parked under calibrated linear daylight LED bars inside Northline Detail Studio bay',
        sq: 'Kupe metalike e errët e parkuar nën ndriçim të kalibruar linear LED brenda kabinës së Northline Detail Studio',
      } satisfies LocalizedText,
    },
    before: {
      src: '/src/assets/images/paint_correction_before_1796771309115.jpg',
      alt: {
        en: 'Uncorrected jet-black hood panel under swirl-finder LED light showing wash marring and clearcoat haze',
        sq: 'Kofano e zezë e pakorrigjuar nën dritën LED të inspektimit që shfaq gërvishtje rrethore dhe mjegullim të llakut',
      } satisfies LocalizedText,
    },
    after: {
      src: '/src/assets/images/paint_correction_after_1796771309329.jpg',
      alt: {
        en: 'Multi-stage corrected and ceramic-coated jet-black hood showing distortion-free mirror clarity',
        sq: 'Kofano e zezë e korrigjuar me disa faza dhe e veshur me qeramikë me qartësi pasqyre pa shtrembërim',
      } satisfies LocalizedText,
    },
    ppf: {
      src: '/src/assets/images/ppf_installation_detail_1796771311511.jpg',
      alt: {
        en: 'Installer laying optically clear urethane paint protection film over a silver sports coupe front fender',
        sq: 'Teknik duke aplikuar film mbrojtës poliuretani optikisht të pastër mbi parafango të përparme argjendi',
      } satisfies LocalizedText,
    },
    interior: {
      src: '/src/assets/images/interior_leather_craft_1796771310232.jpg',
      alt: {
        en: 'Factory-matte conditioned Nappa leather seat bolster and Alcantara steering wheel cockpit',
        sq: 'Kabina me lëkurë Nappa të kondicionuar në mat fabrikë dhe timon Alcantara',
      } satisfies LocalizedText,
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
    hours: {
      en: 'Tue – Sat, 08:30 – 17:30 (By appointment)',
      sq: 'Mar – Sht, 08:30 – 17:30 (Me takim)',
    } satisfies LocalizedText,
    latitude: 47.6659,
    longitude: -122.3756,
  },
  heroStats: [
    {
      value: { en: '2 cars / wk', sq: '2 vetura / javë' },
      label: { en: 'Controlled bay intake', sq: 'Pranim i kontrolluar në kabinë' },
    },
    {
      value: { en: '97 GU avg.', sq: '97 GU mes.' },
      label: { en: '60° post-correction gloss', sq: 'Shkëlqim 60° pas korrigjimit' },
    },
    {
      value: { en: '8.5 mil TPU', sq: '8.5 mil TPU' },
      label: { en: 'Self-healing film gauge', sq: 'Trashësi filmi vetë-shërues' },
    },
    {
      value: { en: '10-year', sq: '10-vjeçare' },
      label: { en: 'Registered film warranty', sq: 'Garanci e regjistruar e filmit' },
    },
  ],
  vehicleSizes: [
    {
      id: 'coupe',
      label: { en: 'Coupe & Sedan', sq: 'Kupe & Sedan' },
      examples: { en: '911, M3, Model 3, Taycan', sq: '911, M3, Model 3, Taycan' },
      multiplier: 1,
    },
    {
      id: 'suv',
      label: { en: 'Crossover & SUV', sq: 'Crossover & SUV' },
      examples: { en: 'Macan, Cayenne, Defender, Rivian R1S', sq: 'Macan, Cayenne, Defender, Rivian R1S' },
      multiplier: 1.2,
    },
    {
      id: 'truck',
      label: { en: 'Full-Size & Exotic', sq: 'SUV i Madh & Ekzotik' },
      examples: { en: 'G-Class, Range Rover, GT3 RS, Ferrari', sq: 'G-Class, Range Rover, GT3 RS, Ferrari' },
      multiplier: 1.35,
    },
  ] satisfies VehicleSizeOption[],
  finishStages: [
    {
      id: 'stage-1',
      serviceId: 'correction',
      label: { en: 'Stage 1 Enhancement', sq: 'Faza 1 Përmirësim' },
      summary: {
        en: 'Single-stage dual-action refinement tailored to newer clearcoats with light dealership wash marring and transport haze.',
        sq: 'Rafinim me një fazë dhe veprim të dyfishtë për llake të reja me gërvishtje të lehta larjeje dhe mjegullim transporti.',
      },
      defectRemoval: { en: '70–75% swirl reduction', sq: '70–75% heqje gërvishtjesh' },
      glossReading: { en: '88 GU (60° meter)', sq: '88 GU (matës 60°)' },
      clearcoatDelta: { en: '1.5–2.2 µm leveled', sq: '1.5–2.2 µm nivelim' },
      bayTime: { en: '1.5 days in bay', sq: '1.5 ditë në kabinë' },
      defaultSlider: 52,
      beforeFilter: 'brightness(0.95) contrast(1.02)',
      afterFilter: 'brightness(0.98) contrast(1.03)',
    },
    {
      id: 'stage-2',
      serviceId: 'correction',
      label: { en: 'Stage 2 Paint Correction', sq: 'Faza 2 Korrigjim Boje' },
      summary: {
        en: 'Heavy compounding followed by jeweling refinement to level deeper RIDS, acid etching, and rotary buffer trails before sealing.',
        sq: 'Abraziv i thellë i ndjekur nga lustrim final për të niveluar gërvishtjet e thella, shenjat acide dhe gjurmët e makinës rrotulluese.',
      },
      defectRemoval: { en: '90–95% defect removal', sq: '90–95% eliminim defektesh' },
      glossReading: { en: '97 GU (60° meter)', sq: '97 GU (matës 60°)' },
      clearcoatDelta: { en: '3.5–4.8 µm leveled', sq: '3.5–4.8 µm nivelim' },
      bayTime: { en: '3 days in bay', sq: '3 ditë në kabinë' },
      defaultSlider: 56,
      beforeFilter: 'brightness(0.96) contrast(1.04)',
      afterFilter: 'brightness(1.02) contrast(1.06)',
    },
    {
      id: 'full-shield',
      serviceId: 'ppf',
      label: { en: 'Correction + Full Front PPF', sq: 'Korrigjim + PPF Ballor i Plotë' },
      summary: {
        en: 'Stage 2 clearcoat correction paired with tucked-edge 8.5 mil self-healing urethane film across high-impact front panels and SiO₂ topcoat.',
        sq: 'Korrigjim i Fazës 2 i kombinuar me film poliuretani 8.5 mil me skaje të palosura në panelet ballore dhe shtresë SiO₂.',
      },
      defectRemoval: { en: '95% + stone-chip armor', sq: '95% + mbrojtje nga gurët' },
      glossReading: { en: '98 GU optical clarity', sq: '98 GU qartësi optike' },
      clearcoatDelta: { en: '+215 µm TPU film layer', sq: '+215 µm shtresë filmi TPU' },
      bayTime: { en: '5 days in bay', sq: '5 ditë në kabinë' },
      defaultSlider: 64,
      beforeFilter: 'brightness(0.94) contrast(1.04)',
      afterFilter: 'brightness(1.04) contrast(1.08)',
    },
  ] satisfies FinishStage[],
  services: [
    {
      id: 'correction',
      number: '01',
      title: { en: 'Multi-Stage Paint Correction', sq: 'Korrigjim Boje me Shumë Faza' },
      shortTitle: { en: 'Paint Correction', sq: 'Korrigjim Boje' },
      summary: {
        en: 'Ultrasonic thickness mapping across every metal panel followed by controlled compounding and jeweling under 5000K CRI-97 inspection lighting.',
        sq: 'Hartëzim tejzanor i trashësisë në çdo panel metalik i ndjekur nga nivelim i kontrolluar dhe lustrim nën ndriçim 5000K CRI-97.',
      },
      basePrice: 1350,
      turnaround: { en: '2–3 days', sq: '2–3 ditë' },
      warranty: { en: 'Documented micron report', sq: 'Raport i dokumentuar mikronësh' },
      deliverables: {
        en: [
          '48-point ultrasonic paint depth chart delivered at pickup',
          'Two-stage iron, tar, and clay decontamination wash',
          'Multi-step rotary and dual-action clearcoat leveling',
          'Panel wipe and optical gloss meter verification',
        ],
        sq: [
          'Tabelë tejzanore me 48 pika të trashësisë së bojës në dorëzim',
          'Larje dekontaminuese dy-fazore për hekur, katran dhe argjilë',
          'Nivelim i llakut me faza të shumëfishta rrotulluese dhe dual-action',
          'Pastrim degresues dhe verifikim me matës optik shkëlqimi',
        ],
      },
      featured: true,
    },
    {
      id: 'ppf',
      number: '02',
      title: { en: 'Paint Protection Film (PPF)', sq: 'Film Mbrojtës i Bojës (PPF)' },
      shortTitle: { en: 'Paint Protection Film', sq: 'Film Mbrojtës PPF' },
      summary: {
        en: 'Custom-extended patterns plotted in-house and tucked around panel edges for invisible stone-chip defense on track cars and highway commuters.',
        sq: 'Shabllone të zgjatura të prera në studio dhe të palosura rreth skajeve të paneleve për mbrojtje të padukshme nga gurët.',
      },
      basePrice: 2450,
      turnaround: { en: '3–5 days', sq: '3–5 ditë' },
      warranty: { en: '10-year yellowing & lift', sq: '10 vjet kundër zverdhjes & ngritjes' },
      deliverables: {
        en: [
          '8.5 mil optically clear or stealth satin urethane film',
          'Wrapped hood, fender, and mirror edges wherever geometry allows',
          'Zero blade-on-paint cutting — digital pattern adjustments only',
          'Complimentary 14-day post-cure edge inspection',
        ],
        sq: [
          'Film poliuretani 8.5 mil optikisht i pastër ose satin mat',
          'Skaje të mbështjella në kofano, parafango dhe pasqyra ku lejon gjeometria',
          'Zero prerje me brisk mbi bojë — vetëm rregullime digjitale të shabllonit',
          'Inspektim falas i skajeve pas 14 ditësh stabilizim',
        ],
      },
      featured: true,
      imageKey: 'ppf',
    },
    {
      id: 'ceramic',
      number: '03',
      title: { en: 'SiO₂ Ceramic Coating', sq: 'Veshje Qeramike SiO₂' },
      shortTitle: { en: 'Ceramic Coating', sq: 'Veshje Qeramike' },
      summary: {
        en: 'Two-layer professional silicon dioxide matrix cured under short-wave infrared lamps for chemical resistance, UV stability, and effortless washing.',
        sq: 'Matricë profesionale dy-shtresore dioksid silici e pjekur me llamba infra të kuqe për rezistencë kimike, stabilitet UV dhe larje të lehtë.',
      },
      basePrice: 1100,
      turnaround: { en: '2 days', sq: '2 ditë' },
      warranty: { en: '5-year annual checkup', sq: '5 vjet kontroll vjetor' },
      deliverables: {
        en: [
          'Two cross-linked base and topcoat SiO₂ layers on painted surfaces',
          'High-temp ceramic coating on wheel faces and brake calipers',
          'Hydrophobic glass sealant on windshield and side glass',
          'Infrared bay cure at 60°C for controlled solvent flash',
        ],
        sq: [
          'Dy shtresa të ndërlidhura SiO₂ (bazë dhe sipërfaqe) mbi bojë',
          'Veshje qeramike e temperaturave të larta në disqe dhe pinza frenash',
          'Vulosës hidrofobik për xhamin e përparmë dhe xhamat anësorë',
          'Pjekje me rreze infra të kuqe në 60°C për lidhje të plotë molekulare',
        ],
      },
    },
    {
      id: 'interior',
      number: '04',
      title: { en: 'Interior Material Restoration', sq: 'Restaurim i Materialeve të Brendshme' },
      shortTitle: { en: 'Interior Restoration', sq: 'Restaurim i Brendshëm' },
      summary: {
        en: 'Dry-vapor extraction and pH-neutral conditioning engineered to return glossy, worn Nappa leather and matted Alcantara to a dry factory-matte sheen.',
        sq: 'Ekstraktim me avull të thatë dhe kondicionim me pH neutral për të rikthyer lëkurën Nappa dhe Alcantara në pamjen mat origjinale.',
      },
      basePrice: 540,
      turnaround: { en: '1 day', sq: '1 ditë' },
      warranty: { en: 'Dye-transfer shield', sq: 'Mbrojtje nga njollat e rrobave' },
      deliverables: {
        en: [
          'Dry steam sanitation of vents, seams, and switchgear crevices',
          'pH-neutral leather degreasing with zero-silicone matte conditioner',
          'Alcantara fiber lift and fluoropolymer stain protection',
          'Matte UV dressing for carbon, open-pore wood, and anodized trim',
        ],
        sq: [
          'Sanitizim me avull të thatë i kanaleve të ajrit, qepjeve dhe butonave',
          'Degresim i lëkurës me pH neutral dhe kondicioner mat pa silikon',
          'Ringritje e fibrave Alcantara dhe mbrojtje fluoropolimere nga njollat',
          'Mbrojtje mat UV për karbon, dru natyral dhe detaje alumini',
        ],
      },
      imageKey: 'interior',
    },
  ] satisfies ServiceItem[],
  caseStudies: [
    {
      id: '992-carrera-gts',
      category: 'correction',
      vehicle: '2024 Porsche 911 Carrera GTS',
      paintFinish: { en: 'Jet Black Metallic', sq: 'E Zezë Metalike Jet' },
      workSummary: {
        en: 'Dealer prep left heavy rotary holograms across the hood and rear quarters. Completed a 26-hour Stage 2 correction and dual-layer SiO₂ coating.',
        sq: 'Përgatitja e koncesionarit kishte lënë holograme të rënda në kofano dhe pjesën e pasme. U krye korrigjim 26-orësh i Fazës 2 dhe veshje dy-shtresore SiO₂.',
      },
      metrics: [
        {
          label: { en: '60° Gloss Meter', sq: 'Matësi i Shkëlqimit 60°' },
          value: { en: '68 -> 97 GU', sq: '68 -> 97 GU' },
        },
        {
          label: { en: 'Clearcoat Removed', sq: 'Llak i Hequr' },
          value: { en: '3.8 µm avg.', sq: '3.8 µm mes.' },
        },
        {
          label: { en: 'Paint Depth Remaining', sq: 'Trashësia e Mbetur' },
          value: { en: '124 µm avg.', sq: '124 µm mes.' },
        },
      ],
      bayHours: { en: '26 hrs', sq: '26 orë' },
      quote: {
        text: {
          en: 'I received a printed micron map of every panel before pick-up. Under direct sun the hood looks like liquid black glass with zero haze.',
          sq: 'Mora një hartë të printuar me mikronë për çdo panel para marrjes. Nën diell të drejtpërdrejtë kofano duket si qelq i zi i lëngshëm pa asnjë mjegullim.',
        },
        author: 'Marcus Lindholm',
        context: {
          en: 'Seattle · 992 Carrera GTS owner',
          sq: 'Seattle · Pronar i 992 Carrera GTS',
        },
      },
    },
    {
      id: 'aston-vantage',
      category: 'ppf',
      vehicle: '2023 Aston Martin Vantage F1',
      paintFinish: { en: 'Satin Aluminite Silver', sq: 'Argjend Satin Aluminite' },
      workSummary: {
        en: 'Full-front stealth PPF with extended wrapped edges over clamshell hood, front bumper, rocker panels, and A-pillars ahead of Pacific Raceways track days.',
        sq: 'PPF mat ballor i plotë me skaje të palosura mbi kofano, parakolp, pragje dhe shtyllat A përpara ditëve në pistën e Pacific Raceways.',
      },
      metrics: [
        {
          label: { en: 'Film Coverage', sq: 'Mbulimi i Filmit' },
          value: { en: 'Full Front + Track', sq: 'Ballor i Plotë + Pistë' },
        },
        {
          label: { en: 'Film Gauge', sq: 'Trashësia e Filmit' },
          value: { en: '8.5 mil TPU', sq: '8.5 mil TPU' },
        },
        {
          label: { en: 'Edge Wrap Rate', sq: 'Skaje të Palosura' },
          value: { en: '94% tucked', sq: '94% të fshehura' },
        },
      ],
      bayHours: { en: '34 hrs', sq: '34 orë' },
      quote: {
        text: {
          en: 'You have to look within six inches to find a single seam line. After three track weekends in rain and gravel, the front splitter is unmarked.',
          sq: 'Duhet të afrohesh në pesëmbëdhjetë centimetra për të gjetur një vijë bashkimi. Pas tre fundjavash në pistë me shi dhe zhavorr, ndarësi ballor është i paprekur.',
        },
        author: 'Claire Takahashi',
        context: {
          en: 'Bellevue · Vantage F1 owner',
          sq: 'Bellevue · Pronare e Vantage F1',
        },
      },
    },
    {
      id: 'bmw-m3-touring',
      category: 'ceramic',
      vehicle: '2025 BMW M3 Competition',
      paintFinish: { en: 'Isle of Man Green', sq: 'E Gjelbër Isle of Man' },
      workSummary: {
        en: 'New-delivery decontamination, Stage 1 jeweling polish, full-body ceramic coating, wheel-off barrel coating, and matte interior leather protection.',
        sq: 'Dekontaminim pas dorëzimit, lustrim i Fazës 1, veshje qeramike e plotë, veshje e brendshme e disqeve dhe mbrojtje mat e lëkurës.',
      },
      metrics: [
        {
          label: { en: 'Water Contact Angle', sq: 'Këndi i Kontaktit me Ujin' },
          value: { en: '114° measured', sq: '114° e matur' },
        },
        {
          label: { en: 'IR Cure Cycle', sq: 'Cikli i Pjekjes IR' },
          value: { en: '60°C · 4 hrs', sq: '60°C · 4 orë' },
        },
        {
          label: { en: '60° Gloss Meter', sq: 'Matësi i Shkëlqimit 60°' },
          value: { en: '81 -> 96 GU', sq: '81 -> 96 GU' },
        },
      ],
      bayHours: { en: '19 hrs', sq: '19 orë' },
      quote: {
        text: {
          en: 'Two winters of Seattle road film rinse straight off with a pre-wash foam. Brake dust wipes off the forged wheels without harsh acid cleaners.',
          sq: 'Dy dimra me papastërti rruge në Seattle shpëlahen menjëherë me shkumë paralarëse. Pluhuri i frenave pastrohet nga disqet pa detergjentë acidë.',
        },
        author: 'Devon Patel',
        context: {
          en: 'Queen Anne · G80 M3 owner',
          sq: 'Queen Anne · Pronar i G80 M3',
        },
      },
    },
  ] satisfies CaseStudy[],
  processSteps: [
    {
      number: '01',
      title: {
        en: 'Intake & Ultrasonic Mapping',
        sq: 'Pranimi & Hartëzimi Tejzanor',
      },
      detail: {
        en: 'We inspect your vehicle together under 5000K lamps and log baseline paint depth in microns across every panel to catch prior resprays or thin edges.',
        sq: 'Inspektojmë automjetin së bashku nën llambat 5000K dhe regjistrojmë trashësinë bazë të bojës në mikronë në çdo panel për të dalluar rilyerjet e mëparshme.',
      },
    },
    {
      number: '02',
      title: {
        en: 'Multi-Stage Decon & Masking',
        sq: 'Dekontaminimi & Maskimi me Faza',
      },
      detail: {
        en: 'Iron fallout removal, tar dissolution, pH-neutral snow foam, and low-tack masking of all rubber seals, matte badges, and trim edges.',
        sq: 'Heqje e grimcave të hekurit, tretje e katranit, shkumë me pH neutral dhe maskim mbrojtës i të gjitha gomave, emblemave mat dhe skajeve plastike.',
      },
    },
    {
      number: '03',
      title: {
        en: 'Controlled Bay Execution',
        sq: 'Ekzekutim i Kontrolluar në Kabinë',
      },
      detail: {
        en: 'Paint leveling, pattern-plotted PPF installation, or SiO₂ coating performed in our climate-stabilized, HEPA-filtered Ballard bay.',
        sq: 'Nivelimi i bojës, aplikimi i filmit PPF me shabllon digjital ose veshja SiO₂ kryhen në kabinën tonë të klimatizuar dhe me filtrim HEPA.',
      },
    },
    {
      number: '04',
      title: {
        en: 'Infrared Cure & Delivery Walkaround',
        sq: 'Pjekje Infra të Kuqe & Dorëzimi',
      },
      detail: {
        en: 'Short-wave IR curing followed by a daylight verification walkaround, aftercare kit orientation, and a complimentary 14-day checkup.',
        sq: 'Pjekje me rreze infra të kuqe me valë të shkurtër, verifikim në dritën e ditës, udhëzim për mirëmbajtjen dhe kontroll falas pas 14 ditësh.',
      },
    },
  ],
} as const;
