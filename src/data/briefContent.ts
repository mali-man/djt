export type LanguageMode = 'tr' | 'en' | 'both';
export type SingleLang = 'tr' | 'en';
export type SectorId = 'defense' | 'energy' | 'health' | 'security';
export type EvidenceFilter = 'all' | 'textile' | 'energy' | 'health' | 'security' | 'defense';

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface HeroMetric {
  value: LocalizedText;
  label: LocalizedText;
  context: LocalizedText;
}

export interface PillarItem {
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  highlight: LocalizedText;
}

export interface CredentialItem {
  domain: LocalizedText;
  organization: string;
  summary: LocalizedText;
  relevance: LocalizedText;
}

export interface SectorMetric {
  value: string;
  label: LocalizedText;
}

export interface SectorPackage {
  id: SectorId;
  index: string;
  name: LocalizedText;
  tabLabel: LocalizedText;
  framework: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  figureCaption: LocalizedText;
  challenge: LocalizedText;
  metrics: SectorMetric[];
  deliverables: LocalizedText[];
  proofAnchor: LocalizedText;
}

export interface EvidenceCase {
  id: string;
  example: string;
  category: Exclude<EvidenceFilter, 'all'>;
  area: LocalizedText;
  outcome: LocalizedText;
  pattern: LocalizedText;
}

export interface GateStep {
  gate: number;
  month: LocalizedText;
  title: LocalizedText;
  deliverable: LocalizedText;
  workshop: LocalizedText;
  paymentTrigger: LocalizedText;
  verification: LocalizedText;
}

export interface TrainingLayer {
  index: string;
  phase: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  outcome: LocalizedText;
}

export const HERO_IMAGE = '/src/assets/images/hero_bangladesh_arch_1797966918148.jpg';

export const NAV_ITEMS = [
  { href: '#thesis', label: { tr: 'Tez', en: 'Thesis' } },
  { href: '#architecture', label: { tr: 'Mimari', en: 'Architecture' } },
  { href: '#packages', label: { tr: 'Paketler', en: 'Packages' } },
  { href: '#evidence', label: { tr: 'Kanıtlar', en: 'Evidence' } },
  { href: '#roadmap', label: { tr: 'Yol Haritası', en: 'Roadmap' } },
];

export const BRIEF_META = {
  brand: 'Bangladesh 2030',
  kicker: {
    tr: 'Yönetici Özeti · Aralık 2026 · Dr. Ali Cem Başarır / ArchEvolve',
    en: 'Executive Summary · December 2026 · Dr. Ali Cem Başarır / ArchEvolve',
  },
  title: {
    tr: 'Bangladeş Dönüşümü İçin Adaptif Mimari ve 6 Aylık Yapılandırma Modeli ANALİZİ',
    en: 'Adaptive Architecture & 6-Month Structuring Model for Bangladesh’s Transformation',
  },
  lead: {
    tr: '2026’da En Az Gelişmiş Ülke (EAGÜ) statüsünden çıkan Bangladeş’in 100 milyar dolarlık 2030 ihracat ve yüksek teknoloji hedefi; tekil projelerin toplamıyla değil, gereksinim analizine %30 bütçe ayıran bütünleşik bir dönüşüm mimarisiyle 3 yıl yerine 6 ayda hayata geçirilebilir.',
    en: 'As Bangladesh graduates from LDC status in 2026, its $100B 2030 export and high-tech industrial vision requires more than isolated projects—it demands an integrated transformation architecture that dedicates 30% of budget to requirements analysis, compressing structuring from 3 years to 6 months.',
  },
  heroCaption: {
    tr: 'Fig. 1 — Dakka’nın su yolları ekseninde büyüyen modern araştırma, sanayi ve yeşil altyapı koridoru vizyonu.',
    en: 'Fig. 1 — Editorial view of Dhaka’s evolving riverfront research, industrial, and green infrastructure corridor.',
  },
  printLabel: { tr: 'Yazdır / PDF', en: 'Print / PDF' },
  copyLabel: { tr: 'Özeti Kopyala', en: 'Copy Summary' },
  copiedLabel: { tr: 'Kopyalandı', en: 'Copied' },
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: { tr: '$40 Mr → $100 Mr', en: '$40B → $100B' },
    label: { tr: '2030 İhracat Hedefi', en: '2030 Export Target' },
    context: { tr: 'Hazır giyimden yüksek katma değere', en: 'From low-cost RMG to high-tech value' },
  },
  {
    value: { tr: '%30', en: '30%' },
    label: { tr: 'Gereksinim Analizi Payı', en: 'Requirements Share' },
    context: { tr: 'Katlanarak büyüyen hata maliyetini önler', en: 'Prevents compounding rework costs' },
  },
  {
    value: { tr: '3 Yıl → 6 Ay', en: '3 Yrs → 6 Mos' },
    label: { tr: 'Yapılandırma Süresi', en: 'Structuring Cycle' },
    context: { tr: 'Paralel ve kapı bazlı mimari süreç', en: 'Parallel stage-gate orchestration' },
  },
  {
    value: { tr: '%46', en: '46%' },
    label: { tr: 'Daha Az Etkileşim Yükü', en: 'Less Review Fatigue' },
    context: { tr: 'ArchEvolve aktif öğrenme döngüsü', en: 'ArchEvolve active learning loop' },
  },
];

export const THESIS_SECTION = {
  heading: {
    tr: '01. Temel Tez ve Atlanan Analizin Maliyeti',
    en: '01. Core Thesis & The Cost of Skipped Analysis',
  },
  subheading: {
    tr: 'Geleneksel rapor üreten danışmanlık yerine, tasarım ve sonuç sorumluluğunu uçtan uca üstlenen mimari disiplin.',
    en: 'Replacing report-only consulting with end-to-end accountable architecture, design, and handover.',
  },
  paragraph1: {
    tr: 'Bangladeş, yıllık 40 milyar doları aşan hazır giyim ihracatıyla dünyanın ikinci büyük tekstil ihracatçısıdır; ancak bu ölçek büyük ölçüde düşük katma değerli ve emek yoğun üretime dayanmaktadır. 2026 yılındaki EAGÜ çıkışı ve 2030 “Made in Bangladesh” vizyonu, ülkeyi savunma, enerji, sağlık ve güvenlik alanlarında eşzamanlı ve yüksek teknolojili bir sıçrama yapmaya zorlamaktadır.',
    en: 'Bangladesh is the world’s second-largest apparel exporter at over $40B annually, yet its scale still depends heavily on low-margin, labor-intensive output. Graduating from LDC status in 2026 while pursuing its 2030 “Made in Bangladesh” vision demands a synchronized high-technology leap across defense, energy, healthcare, and public security.',
  },
  paragraph2: {
    tr: 'Dr. Ali Cem Başarır’ın savunma, enerji, sağlık, üniversite ve teknopark kurulumlarında biriken dönüşüm mimarlığı metodolojisi açık bir ekonomik gerçekliğe dayanır: Gereksinim analizine proje bütçesinin yaklaşık %30’u ayrılmadığında, eksiklikler tasarım, uygulama ve işletme aşamalarında katlanarak büyüyen maliyetlere dönüşür. Doğru analiz, hazır referans şablonları ve eşzamanlı orkestrasyonla aynı yapılandırma çok daha düşük maliyetle 3 yıl yerine 6 ayda tamamlanır.',
    en: 'Drawing on Dr. Ali Cem Başarır’s leadership across defense, energy, healthcare, university founding, and technopark design, this brief establishes a clear economic rule: failing to allocate roughly 30% of project budget to requirements analysis creates exponentially larger downstream costs during design, build, and operations. With disciplined analysis, proven templates, and parallel orchestration, structuring drops from 3 years to 6 months.',
  },
  pullQuote: {
    tr: '“Bangladeş’in dönüşümü tekil sektörel projelerin toplamından değil; ortak bir mimari zekâdan doğan bütünleşik bir kapasiteden doğacaktır.”',
    en: '“Bangladesh’s transformation will not emerge from a sum of isolated projects, but from an integrated capability born of shared architectural intelligence.”',
  },
  pullQuoteMeta: {
    tr: 'Dr. Ali Cem Başarır · ArchEvolve, Londra',
    en: 'Dr. Ali Cem Başarır · ArchEvolve, London',
  },
};

export const COMPARISON_DATA = {
  title: {
    tr: 'Geleneksel 3 Yıllık Model ve 6 Aylık Adaptif Mimari Karşılaştırması',
    en: 'Traditional 3-Year Sequential vs. Adaptive 6-Month Parallel Structuring',
  },
  subtitle: {
    tr: 'Ardışık bekleme ve geç fark edilen uyumsuzluklar yerine eşzamanlı tasarım ve aşamalı onay disiplini.',
    en: 'Replacing sequential delays and late rework with concurrent architecture and milestone-gated validation.',
  },
  traditionalLabel: { tr: 'Geleneksel Yaklaşım · 36 Ay', en: 'Traditional Approach · 36 Months' },
  adaptiveLabel: { tr: 'Adaptif Mimari · 6 Ay', en: 'Adaptive Architecture · 6 Months' },
  traditionalSteps: [
    { label: { tr: 'Durum Analizi', en: 'Assessment' }, width: 18 },
    { label: { tr: 'Uzlaşma Bekleyişi', en: 'Alignment Delays' }, width: 24 },
    { label: { tr: 'Sıfırdan Tasarım', en: 'Blank-Slate Design' }, width: 28 },
    { label: { tr: 'Revizyon ve Tedarik', en: 'Rework & Tender' }, width: 30 },
  ],
  adaptiveSteps: [
    { label: { tr: '%30 Analiz + Atölye', en: '30% Analysis + Workshops' }, width: 30 },
    { label: { tr: 'Paralel ArchEvolve Tasarım', en: 'Parallel ArchEvolve Design' }, width: 42 },
    { label: { tr: 'Pilot ve Sözleşme', en: 'Pilot & Turnkey Lock' }, width: 28 },
  ],
  costLegend: {
    tr: 'Hata düzeltme maliyetinin aşamalara göre göreceli büyümesi (temsili eğri)',
    en: 'Illustrative growth of error-remediation cost across project lifecycle',
  },
  costStages: [
    { tr: 'Analiz', en: 'Analysis' },
    { tr: 'Tasarım', en: 'Design' },
    { tr: 'Uygulama', en: 'Build' },
    { tr: 'Ürün / İşletme', en: 'Operations' },
  ],
  traditionalCaption: {
    tr: 'Düşük ön analiz -> geç tespit -> yüksek revizyon ve entegrasyon kaybı.',
    en: 'Underfunded analysis -> late fault detection -> compounding integration loss.',
  },
  adaptiveCaption: {
    tr: 'Önceden ayrılan %30 analiz payı -> 6 ay sonunda anahtar teslim hazır mimari.',
    en: 'Upfront 30% analysis discipline -> turnkey-ready architecture in 6 months.',
  },
};

export const ARCHITECTURE_SECTION = {
  heading: {
    tr: '02. Dönüşüm Mimarisi ve Çok Sektörlü Liderlik Birikimi',
    en: '02. Transformation Architecture & Cross-Sector Credentials',
  },
  subheading: {
    tr: 'Tasarım, teknoloji paketi, tedarik modeli, eğitim ve bağımsız işletmeye devir süreçlerini birleştiren üçlü omurga.',
    en: 'Three methodological pillars uniting architecture, technology packages, procurement, training, and self-reliant handover.',
  },
};

export const ARCHITECTURE_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: {
      tr: 'Çok Mimarlı İşbirlikçi Tasarım',
      en: 'Multi-Architect Collaborative Design',
    },
    subtitle: { tr: 'ArchEvolve Çerçevesi', en: 'ArchEvolve Framework' },
    summary: {
      tr: 'Aday mimarilerden oluşan popülasyon, farklı paydaş tercihlerini temsil eden alt popülasyonlarla eşzamanlı evrimleştirilir. Yapay sinir ağı tabanlı vekil değerlendirici, ekip geri bildirimiyle öğrenerek çok aktörlü karar tıkanmalarını çözer.',
      en: 'Candidate architectures evolve simultaneously alongside separate populations capturing each stakeholder’s preferences. A neural-network preference surrogate learns from team feedback to prevent multi-actor decision bottlenecks.',
    },
    highlight: {
      tr: 'İnsan etkileşimi ihtiyacında %46’ya varan azalma.',
      en: 'Up to 46% reduction in human evaluation fatigue.',
    },
  },
  {
    index: '02',
    title: {
      tr: 'Donanım–Yazılım Ortak Tasarımı',
      en: 'Hardware–Software Co-Design',
    },
    subtitle: { tr: 'Kaynağında Maliyet Önleme', en: 'Eliminating Integration Debt' },
    summary: {
      tr: 'Önce donanımı üretip ardından yazılım geliştirme yaklaşımı sistem ömrü boyunca ağır entegrasyon maliyetleri doğurur. Algoritma, yazılım, bilgisayar mimarisi ve depolama katmanları ilk günden eşzamanlı tasarlanır.',
      en: 'Sequential “hardware-first, software-later” engineering breeds lifelong integration costs. Algorithms, software, compute architecture, and storage systems are engineered concurrently from day one.',
    },
    highlight: {
      tr: 'Tekrarlı entegrasyon ve uyumluluk riskini kaynağında keser.',
      en: 'Eliminates late-stage interoperability and rework risks.',
    },
  },
  {
    index: '03',
    title: {
      tr: 'Bütüncül Ekosistem Tasarımı',
      en: 'Holistic Ecosystem Design',
    },
    subtitle: { tr: 'SymbioNatura Metodolojisi', en: 'SymbioNatura Methodology' },
    summary: {
      tr: 'Dönüşüm yalnızca teknik bir mühendislik problemi değildir. Doğa zekâsı, kadim bilgi ve ileri teknoloji birleştirilerek ekolojik sürdürülebilirlik, kültürel uyum ve beşerî sermaye birlikte kurgulanır.',
      en: 'Transformation goes far beyond hardware and code. By integrating nature’s intelligence, heritage wisdom, and advanced technology, ecological resilience, cultural fit, and human capital are designed together.',
    },
    highlight: {
      tr: 'Teknoloji + ekoloji + beşerî sermaye bütünlüğü.',
      en: 'Balanced tech, ecological, and human-capital integration.',
    },
  },
];

export const CREDENTIALS_TITLE = {
  tr: 'Dr. Ali Cem Başarır’ın Doğrudan Uygulanabilir Referans Deneyimi',
  en: 'Dr. Ali Cem Başarır’s Applicable Cross-Sector Track Record',
};

export const CREDENTIALS_NOTE = {
  tr: 'Savunma sanayiinde ASELSAN, Sahil Güvenlik Komutanlığı ve Savunma Sanayii Başkanlığı düzeyindeki deneyime ek olarak sivil sektörlerdeki doğrudan karşılıklar:',
  en: 'Alongside defense architecture experience with ASELSAN, the Turkish Coast Guard, and the Presidency of Defense Industries (SSB):',
};

export const CREDENTIALS: CredentialItem[] = [
  {
    domain: { tr: 'Enerji & Güneş Teknolojileri', en: 'Energy & Solar Tech' },
    organization: 'CW Enerji',
    summary: {
      tr: 'Türkiye’nin önde gelen fotovoltaik panel/hücre üreticisinde dönüşüm ve Ar-Ge yönetimi; ODTÜ GÜNAM iş birliği ve 48 tescilli marka ile yeni nesil hücre yatırımları.',
      en: 'Led transformation and R&D at Turkey’s leading PV panel and cell maker; collaborated with ODTÜ GÜNAM on next-generation cells across a portfolio of 48 trademarks.',
    },
    relevance: {
      tr: 'Bangladeş çatı tipi güneş ve yenilenebilir enerji hedefi için doğrudan model.',
      en: 'Direct blueprint for Bangladesh’s rooftop solar and renewables push.',
    },
  },
  {
    domain: { tr: 'Holding Düzeyi Dönüşüm', en: 'Conglomerate Transformation' },
    organization: 'Polin Holding',
    summary: {
      tr: 'Çok sektörlü holding yapısında dijital ve kurumsal dönüşüm programlarının merkezi mimari orkestrasyonu.',
      en: 'Orchestrated enterprise-wide digital and institutional transformation across a multi-sector industrial holding.',
    },
    relevance: {
      tr: 'Meghna, DBL ve PRAN gibi büyük Bangladeş gruplarına uyarlanabilir dönüşüm ofisi modeli.',
      en: 'Transformation-office template for Meghna, DBL, and PRAN groups.',
    },
  },
  {
    domain: { tr: 'İkili Kullanımlı Teknolojiler', en: 'Dual-Use Ecosystems' },
    organization: 'Menatek & Tommatech',
    summary: {
      tr: 'Menatek’te küresel kara platformu bileşen mühendisliği; Tommatech’te güneş paneli, invertör ve enerji depolama sistemleri Ar-Ge ve dönüşüm deneyimi.',
      en: 'Defense engineering systems at Menatek paired with PV panels, inverters, and energy storage R&D at Tommatech.',
    },
    relevance: {
      tr: 'Savunma ve sivil enerji teknolojilerinin aynı ekosistemde eşgeliştirilmesi.',
      en: 'Proves co-development of defense and civilian clean-tech capabilities.',
    },
  },
  {
    domain: { tr: 'Sağlık Ar-Ge & Akademi', en: 'Health R&D & Academia' },
    organization: 'Üniversite & Antalya Tekno-Park',
    summary: {
      tr: 'Hibe destekli sağlık iş modeli geliştirme; 2013–2016 arası üniversite kuruluşunda genel sekreter ve rektör danışmanlığı; Antalya Tekno-Park ekosistem tasarımı.',
      en: 'Grant-winning healthcare innovation model; founding Secretary General & Rector’s Advisor (2013–2016); ecosystem blueprint for Antalya Tekno-Park.',
    },
    relevance: {
      tr: 'Sağlık inovasyon ağı ve teknopark kurulum stratejisine doğrudan kaynak.',
      en: 'Directly informs health innovation networks and technopark strategy.',
    },
  },
];

export const SECTORS_SECTION = {
  heading: {
    tr: '03. Modüler Sektörel Dönüşüm Paketleri',
    en: '03. Modular Sectoral Transformation Packages',
  },
  subheading: {
    tr: 'Her paket; referans mimari, veri standartları, donanım-yazılım bileşenleri, siber güvenlik, eğitim, kabul kriterleri ve tedarik şablonunu içerir.',
    en: 'Each package bundles reference architecture, data standards, hardware-software components, cybersecurity, training, acceptance criteria, and tender templates.',
  },
  challengeLabel: { tr: 'Mevcut Durum ve İhtiyaç', en: 'Current Gap & Context' },
  deliverablesLabel: { tr: 'Paket Kapsamındaki Öncelikli Çıktılar', en: 'Core Package Deliverables' },
  proofLabel: { tr: 'Türkiye Referans Kanıtı', en: 'Turkish Reference Proof' },
  matrixHeading: { tr: 'Dört Sektör Hızlı Karşılaştırma', en: 'At-a-Glance Sector Matrix' },
};

export const SECTOR_PACKAGES: SectorPackage[] = [
  {
    id: 'defense',
    index: '01',
    name: {
      tr: 'Savunma Sanayii ve Birlik Hazırlık',
      en: 'Defense Industry & Force Readiness',
    },
    tabLabel: { tr: 'Savunma', en: 'Defense' },
    framework: { tr: 'Forces Goal 2030', en: 'Forces Goal 2030' },
    image: '/src/assets/images/sector_defense_1797966918217.jpg',
    imageAlt: {
      tr: 'Modern insansız hava aracı montaj ve mühendislik tesisi',
      en: 'Modern unmanned aerial vehicle assembly and engineering facility',
    },
    figureCaption: {
      tr: 'Fig. 2 — “Satın al” modelinden “birlikte üret” kapasitesine geçişi simgeleyen İHA üretim hattı mimarisi.',
      en: 'Fig. 2 — UAV engineering and assembly model illustrating the shift from “buy” to “co-produce”.',
    },
    challenge: {
      tr: 'Forces Goal 2030 ilerlese de birliklerin ağ merkezli müşterek harekât entegrasyonu eksiktir; eski ve yeni hava savunma sistemleri parçalı durumdadır ve kademeli ulusal rezerv/seferberlik modeli tanımlanmamıştır.',
      en: 'While Forces Goal 2030 advances, forces lack advanced networking and joint-operations architecture; legacy and new air defenses remain fragmented, and structured tiered mobilization/reserve models are absent.',
    },
    metrics: [
      { value: '2030', label: { tr: 'Modernizasyon Ufku', en: 'Target Horizon' } },
      { value: '2+2', label: { tr: 'İstişare Mekanizması', en: 'Consultation Format' } },
      { value: 'NATO', label: { tr: 'Uyumlu Referans', en: 'Compatible Standard' } },
    ],
    deliverables: [
      {
        tr: 'Bogura ortak İHA üretim ve montaj hattının devreye alınması, yerel mühendislik kapasitesinin güçlendirilmesi.',
        en: 'Commissioning the Bogura joint UAV production/assembly line and building local engineering talent.',
      },
      {
        tr: 'Müşterek harekât mimarisi için ağ merkezli iletişim ve komuta yeteneklerinin kurulması.',
        en: 'Establishing network-centric capabilities for joint operational architecture.',
      },
      {
        tr: 'Parçalı hava savunma sistemlerinin tekil bir komuta-kontrol katmanında bütünleştirilmesi.',
        en: 'Unifying fragmented legacy and modern air defenses under an integrated command-and-control layer.',
      },
      {
        tr: 'İkili kullanımlı teknolojilerle savunma Ar-Ge’sinin sivil sanayiye yayılımı ve ortak hazırlık değerlendirme çerçevesi.',
        en: 'Dual-use R&D spillover to civilian industry alongside a joint force-readiness evaluation framework.',
      },
    ],
    proofAnchor: {
      tr: 'Bogura ortak İHA tesisi ve Türkiye’nin NATO uyumlu savunma ekosistemi (ASELSAN, Menatek disiplini).',
      en: 'Bogura joint UAV facility and Turkey’s NATO-compatible ecosystem (ASELSAN, Menatek engineering discipline).',
    },
  },
  {
    id: 'energy',
    index: '02',
    name: {
      tr: 'Enerji ve Akıllı Şebeke Dönüşümü',
      en: 'Energy & Smart Grid Transformation',
    },
    tabLabel: { tr: 'Enerji', en: 'Energy' },
    framework: { tr: '2030 Yenilenebilir Hedefi', en: '2030 Renewables Target' },
    image: '/src/assets/images/sector_energy_1797966917847.jpg',
    imageAlt: {
      tr: 'Güneş enerjisi panelleri ile entegre modern dijital trafo merkezi',
      en: 'Modern digital electrical substation integrated with solar panels',
    },
    figureCaption: {
      tr: 'Fig. 3 — Dijital trafo merkezi ve dağıtık fotovoltaik üretimin bütünleşik şebeke yapısı.',
      en: 'Fig. 3 — Integrated digital substation and distributed photovoltaic grid infrastructure.',
    },
    challenge: {
      tr: 'Elektrik erişimi evrensele yaklaşsa da iletim-dağıtım kayıpları %10 düzeyindedir, enerji ithalat bağımlılığı %62,5’e ulaşmıştır ve yenilenebilir enerjinin şebekedeki payı yalnızca %1,5’tir.',
      en: 'Despite near-universal electricity access, transmission and distribution losses stand at 10%, energy import dependency has climbed to 62.5%, and renewables represent only 1.5% of the grid.',
    },
    metrics: [
      { value: '%10', label: { tr: 'İletim / Dağıtım Kaybı', en: 'Grid T&D Losses' } },
      { value: '%62.5', label: { tr: 'İthalat Bağımlılığı', en: 'Import Dependency' } },
      { value: '%1.5 → %20', label: { tr: 'Yenilenebilir Payı (2030)', en: 'Renewables Share (2030)' } },
    ],
    deliverables: [
      {
        tr: 'Dakka ve Chattogram’daki kritik trafo merkezlerinde dijitalleşme pilotlarının uygulanması.',
        en: 'Digital substation modernization pilots at critical nodes in Dhaka and Chattogram.',
      },
      {
        tr: 'SCADA ve PMU verilerinin merkezi izleme platformunda birleştirilmesi.',
        en: 'Consolidating SCADA and PMU telemetry inside a unified monitoring platform.',
      },
      {
        tr: 'Yapay zekâ destekli talep tahmini, arz optimizasyonu ve akıllı sayaç entegrasyonu.',
        en: 'AI-driven load forecasting, supply optimization, and smart metering rollout.',
      },
      {
        tr: 'Çatı tipi güneş enerjisi bağlantısı ve ulusal akıllı şebeke komuta merkezi mimarisi.',
        en: 'Rooftop solar integration paired with a national smart-grid command center architecture.',
      },
    ],
    proofAnchor: {
      tr: 'TEİAŞ / Hitachi Energy Türkiye ilk dijital trafo merkezi pilotu, EKOS Electric ve CW Enerji birikimi.',
      en: 'TEİAŞ / Hitachi Energy digital substation pilot, EKOS Electric, and CW Enerji solar expertise.',
    },
  },
  {
    id: 'health',
    index: '03',
    name: {
      tr: 'Sağlık Sistemi Dijital Dönüşümü',
      en: 'Healthcare Digital Transformation',
    },
    tabLabel: { tr: 'Sağlık', en: 'Healthcare' },
    framework: { tr: 'FHIR & Sürveyans Ağı', en: 'FHIR & Surveillance' },
    image: '/src/assets/images/sector_health_1797966918004.jpg',
    imageAlt: {
      tr: 'Güney Asya’da doğal ışıklı modern dijital sağlık araştırma merkezi',
      en: 'Sunlit contemporary digital healthcare research center in South Asia',
    },
    figureCaption: {
      tr: 'Fig. 4 — Düşük maliyetli bulut sürveyansı ve birlikte çalışabilir klinik karar altyapısı.',
      en: 'Fig. 4 — Low-cost cloud surveillance paired with interoperable clinical decision infrastructure.',
    },
    challenge: {
      tr: 'VaxEPI, Go.Data ve dijital mikro planlama kazanımlarına karşın dijital okuryazarlık, veri kalitesi, özel sektör veri paylaşımı ve sistemler arası birlikte çalışabilirlik eksiklikleri devam etmektedir.',
      en: 'Tools like VaxEPI and Go.Data delivered early gains, yet digital literacy gaps, inconsistent data quality, private-sector silos, and weak interoperability still limit nationwide impact.',
    },
    metrics: [
      { value: '~$100', label: { tr: 'SALGINTR Bulut Maliyeti', en: 'SALGINTR Cloud Cost' } },
      { value: 'FHIR', label: { tr: 'Veri Entegrasyon Standardı', en: 'Data Standard' } },
      { value: '1 Hafta', label: { tr: 'Öz Bildirim Döngüsü', en: 'Self-Report Cycle' } },
    ],
    deliverables: [
      {
        tr: 'Seçilmiş ilçelerde düşük maliyetli, bulut tabanlı hastalık sürveyansı pilotunun devreye alınması.',
        en: 'Low-cost, cloud-based epidemiological surveillance pilots across selected districts.',
      },
      {
        tr: 'FHIR standardıyla kamu ve özel sektör sağlık verilerinin birlikte çalışabilir entegrasyonu.',
        en: 'Interoperable FHIR-compliant data exchange across public and private providers.',
      },
      {
        tr: 'Ön saha sağlık personeli için uygulamalı dijital okuryazarlık ve veri kalitesi eğitimi.',
        en: 'Applied digital literacy and data-stewardship modules for frontline health workers.',
      },
      {
        tr: 'Güvenilir veri üzerinde çalışan yapay zekâ destekli klinik karar destek araçları.',
        en: 'AI-assisted clinical decision-support tools built atop clean, standardized data.',
      },
    ],
    proofAnchor: {
      tr: 'Yaklaşık 100 ABD doları altyapı maliyetiyle çalışan SALGINTR haftalık sürveyans modeli.',
      en: 'Turkey’s SALGINTR cloud surveillance system operating at roughly $100 in infrastructure cost.',
    },
  },
  {
    id: 'security',
    index: '04',
    name: {
      tr: 'Güvenlik Sistem Mimarisi',
      en: 'Security Systems Architecture',
    },
    tabLabel: { tr: 'Güvenlik', en: 'Security' },
    framework: { tr: 'Amanot-Net · Edge AI', en: 'Amanot-Net · Edge AI' },
    image: '/src/assets/images/sector_security_1797966918873.jpg',
    imageAlt: {
      tr: 'Modern Güney Asya metropol transit merkezi ve kamusal meydan',
      en: 'Modern South Asian metropolitan transit hub and public square at dusk',
    },
    figureCaption: {
      tr: 'Fig. 5 — Ağ kesintisine dayanıklı, çift kanallı kamusal alan ve kritik altyapı koruma ağı.',
      en: 'Fig. 5 — Outage-resilient, dual-channel protection architecture for transit and civic infrastructure.',
    },
    challenge: {
      tr: 'Mevcut güvenlik yaklaşımı reaktiftir; yapay zekâ destekli kamera yatırımları artsa da ağ kesintilerine dayanıklılık, sistemler arası entegrasyon ve veri bütünlüğü katmanları zayıftır.',
      en: 'Current security posture remains largely reactive. Despite rising camera investments, resilience against network outages, cross-agency interoperability, and data integrity layers remain weak.',
    },
    metrics: [
      { value: '<450 ms', label: { tr: 'Tespit–Uyarı Gecikmesi', en: 'Alert Latency' } },
      { value: '0.89', label: { tr: 'mAP@0.5 Doğruluk', en: 'mAP@0.5 Accuracy' } },
      { value: 'LoRaWAN', label: { tr: 'Yedek İletişim Hattı', en: 'Failover Channel' } },
    ],
    deliverables: [
      {
        tr: 'Dakka ve Chattogram’daki yoğun kamusal alanlarda çift kanallı edge AI pilotları.',
        en: 'Dual-channel edge AI pilots across high-density public spaces in Dhaka and Chattogram.',
      },
      {
        tr: 'LoRaWAN yedek hatlarıyla kesinti altında kesintisiz uyarı ve veri akışı.',
        en: 'Resilient LoRaWAN failover ensuring alert continuity during primary network outages.',
      },
      {
        tr: 'Kritik altyapı noktalarına modüler yayılım ve ulusal komuta-kontrol entegrasyonu.',
        en: 'Modular expansion to critical infrastructure integrated into a national command architecture.',
      },
      {
        tr: 'Kurumsal ölçekte veri bütünlüğü, siber güvenlik ve izlenebilirlik katmanı.',
        en: 'End-to-end data integrity, cybersecurity, and auditability layers.',
      },
    ],
    proofAnchor: {
      tr: 'Bangladeş’te geliştirilen Amanot-Net mimarisi: 450 ms altı gecikme ve 0.89 mAP@0.5 doğruluk.',
      en: 'Locally developed Amanot-Net architecture: sub-450 ms alert latency and 0.89 mAP@0.5 accuracy.',
    },
  },
];

export const EVIDENCE_SECTION = {
  heading: {
    tr: '04. Türkiye’den Kanıtlanmış Örnekler ve Ortak Başarı Örüntüsü',
    en: '04. Proven Turkish Track Record & Shared Success Pattern',
  },
  subheading: {
    tr: 'Her alanda önce düşük maliyetli, yerel koşullara uyarlanmış bir kavram kanıtı; ardından ölçekleme ve mimari entegrasyon.',
    en: 'Every domain follows the same discipline: start with a low-cost, locally adapted proof of concept, then scale into full architectural integration.',
  },
  columns: {
    example: { tr: 'Örnek', en: 'Case' },
    area: { tr: 'Alan', en: 'Sector' },
    outcome: { tr: 'Kanıtlanmış Başarı', en: 'Proven Outcome' },
  },
  filters: [
    { id: 'all' as EvidenceFilter, label: { tr: 'Tümü', en: 'All' } },
    { id: 'textile' as EvidenceFilter, label: { tr: 'Tekstil', en: 'Textile' } },
    { id: 'energy' as EvidenceFilter, label: { tr: 'Enerji', en: 'Energy' } },
    { id: 'health' as EvidenceFilter, label: { tr: 'Sağlık', en: 'Health' } },
    { id: 'security' as EvidenceFilter, label: { tr: 'Güvenlik', en: 'Security' } },
    { id: 'defense' as EvidenceFilter, label: { tr: 'Savunma', en: 'Defense' } },
  ],
};

export const EVIDENCE_CASES: EvidenceCase[] = [
  {
    id: 'tam',
    example: 'TAM Hangers',
    category: 'textile',
    area: { tr: 'Tekstil yan sanayi', en: 'Apparel supply chain' },
    outcome: {
      tr: 'Meghna Group ortaklığıyla Bangladeş’te üretim; H&M, Primark, C&A ve M&S gibi küresel markalara tedarik.',
      en: 'Joint venture with Meghna Group manufacturing in Bangladesh for H&M, Primark, C&A, and M&S.',
    },
    pattern: { tr: 'Yerel ortaklık + küresel tedarik ölçeği', en: 'Local JV + global retail integration' },
  },
  {
    id: 'sanko',
    example: 'SANKO / ISKO',
    category: 'textile',
    area: { tr: 'Entegre denim', en: 'Integrated denim' },
    outcome: {
      tr: 'DBL Group ile 300 milyon dolarlık yatırım, 4.400 doğrudan istihdam; Ar-Ge ve iplik üretiminin taşınması.',
      en: '$300M integrated investment with DBL Group, 4,400 direct jobs; R&D and spinning transferred locally.',
    },
    pattern: { tr: 'Ar-Ge + yerel yüksek katma değer', en: 'R&D localization + high-value manufacturing' },
  },
  {
    id: 'ekos',
    example: 'EKOS Electric',
    category: 'energy',
    area: { tr: 'Enerji mühendisliği', en: 'Power engineering' },
    outcome: {
      tr: 'Dakka’da mühendislik ve taahhüt ofisi; 37 ülkede enerji altyapısı modernizasyonu deneyimi.',
      en: 'Active Dhaka engineering & contracting office backed by grid modernization across 37 countries.',
    },
    pattern: { tr: 'Mühendislik varlığı + küresel saha tecrübesi', en: 'Local engineering hub + global execution' },
  },
  {
    id: 'salgintr',
    example: 'SALGINTR',
    category: 'health',
    area: { tr: 'Sağlık sürveyansı', en: 'Health surveillance' },
    outcome: {
      tr: 'Yaklaşık 100 ABD doları bulut altyapı maliyetiyle haftalık hekim öz bildirimine dayalı ölçeklenebilir model.',
      en: 'Cloud-based ILI surveillance operating at ~$100 infrastructure cost via weekly clinician self-reporting.',
    },
    pattern: { tr: 'Düşük maliyetli kanıt -> ulusal ölçek', en: 'Low-cost PoC -> national scalability' },
  },
  {
    id: 'amanot',
    example: 'Amanot-Net',
    category: 'security',
    area: { tr: 'Güvenlik mimarisi', en: 'Security architecture' },
    outcome: {
      tr: 'Edge AI ve LoRaWAN yedek hattıyla 450 ms altında uyarı gecikmesi ve 0.89 mAP@0.5 doğruluk.',
      en: 'Dual-channel Edge AI + LoRaWAN failover achieving <450 ms alert latency and 0.89 mAP@0.5 accuracy.',
    },
    pattern: { tr: 'Kesintiye dayanıklı yerel tasarım', en: 'Outage-resilient local architecture' },
  },
  {
    id: 'teias',
    example: 'TEİAŞ / Hitachi Energy',
    category: 'energy',
    area: { tr: 'Enerji şebekesi', en: 'Smart power grid' },
    outcome: {
      tr: 'Türkiye’nin ilk gerçek dünya dijital trafo merkezi pilotu; akıllı şebeke geçişi için operasyonel referans.',
      en: 'Turkey’s first real-world digital substation pilot serving as a blueprint for smart-grid transition.',
    },
    pattern: { tr: 'Saha doğrulanmış dijital dönüşüm', en: 'Field-proven grid digitization' },
  },
  {
    id: 'bogura',
    example: 'Bogura İHA Tesisi',
    category: 'defense',
    area: { tr: 'Savunma sanayii', en: 'Defense industry' },
    outcome: {
      tr: 'Türkiye teknik desteğiyle ortak üretim; sınır gözetimi ve afet yönetimi kullanım alanları.',
      en: 'Joint UAV production with Turkish technical support for border surveillance and disaster response.',
    },
    pattern: { tr: 'Birlikte üretim + çift kullanım', en: 'Co-production + dual-use impact' },
  },
];

export const ROADMAP_SECTION = {
  heading: {
    tr: '05. 6 Aylık Aşamalı Kapı Modeli ve Adaptif Eğitim',
    en: '05. 6-Month Stage-Gate Model & Adaptive Training',
  },
  subheading: {
    tr: 'Ödemeler yalnızca onaylanmış tasarım ve doğrulama teslimatlarına bağlanır; devir, kurum sistemi bağımsız işletebildiğinde tamamlanır.',
    en: 'Payments unlock strictly against verified deliverables; handover completes only when local institutions prove independent operational mastery.',
  },
  detailLabels: {
    deliverable: { tr: 'Somut Kapı Çıktısı', en: 'Concrete Deliverable' },
    workshop: { tr: 'Gömülü Eğitim / Atölye', en: 'Embedded Workshop' },
    payment: { tr: 'Ödeme Eşiği', en: 'Payment Trigger' },
    verification: { tr: 'Doğrulama Kriteri', en: 'Acceptance Criterion' },
  },
  trainingHeading: {
    tr: 'Üç Katmanlı Sürece Gömülü Eğitim Modeli',
    en: 'Three-Layer Embedded Adaptive Training',
  },
  turnkeyNote: {
    tr: '6. ayın sonunda her paket anahtar teslim sözleşmeye dönüşür: ödemeler tasarım onayı, pilot devreye alma, entegrasyon testleri, kullanıcı kabul testleri ve nihai devir eşiklerine bağlanır.',
    en: 'At Month 6, every package converts into a turnkey contract where payments tie directly to design approval, pilot go-live, integration tests, user acceptance, and final operational handover.',
  },
};

export const GATE_STEPS: GateStep[] = [
  {
    gate: 1,
    month: { tr: 'Ay 1', en: 'Month 1' },
    title: { tr: 'Durum ve Olgunluk Envanteri', en: 'Baseline & Maturity Inventory' },
    deliverable: {
      tr: 'Mevcut altyapı, veri kalitesi, insan kaynağı ve mevzuat haritası.',
      en: 'Audit of existing infrastructure, data quality, talent baseline, and regulatory landscape.',
    },
    workshop: {
      tr: 'Paydaşlarla ortak sorun tanımlama ve saha gerçeği atölyeleri.',
      en: 'Joint problem-framing and field-reality workshops with operational stakeholders.',
    },
    paymentTrigger: {
      tr: 'Onaylı olgunluk envanter raporu teslimi.',
      en: 'Sign-off on verified baseline maturity report.',
    },
    verification: {
      tr: 'Bakanlık ve kurum teknik temsilcilerinin ortak doğrulaması.',
      en: 'Cross-agency technical validation by host stakeholders.',
    },
  },
  {
    gate: 2,
    month: { tr: 'Ay 2', en: 'Month 2' },
    title: { tr: 'Paydaş Uzlaşması ve Öncelik Matrisi', en: 'Alignment & Priority Matrix' },
    deliverable: {
      tr: 'ArchEvolve çok mimarlı değerlendirmesiyle sıralanmış öncelik ve kapsam matrisi.',
      en: 'Ranked priority and scope matrix synthesized via ArchEvolve multi-architect evaluation.',
    },
    workshop: {
      tr: 'Ortak dil kurma, direnci azaltma ve karar önceliklendirme oturumları.',
      en: 'Shared-vocabulary, change-alignment, and trade-off prioritization sessions.',
    },
    paymentTrigger: {
      tr: 'Paydaş imzalı öncelik matrisi ve kapsam onayı.',
      en: 'Stakeholder-signed priority matrix and scope lock.',
    },
    verification: {
      tr: 'Karar vericiler arasında belgelenmiş konsensüs eşiği.',
      en: 'Documented multi-stakeholder consensus threshold.',
    },
  },
  {
    gate: 3,
    month: { tr: 'Ay 3', en: 'Month 3' },
    title: { tr: 'Hedef Mimari ve Veri Modeli', en: 'Target Architecture & Data Model' },
    deliverable: {
      tr: 'Referans mimari dokümanı, FHIR/SCADA veri standartları ve donanım-yazılım eş tasarımı.',
      en: 'Reference architecture, FHIR/SCADA data standards, and co-designed HW-SW blueprint.',
    },
    workshop: {
      tr: 'Mühendislik ve BT ekipleriyle mimari okuryazarlık ve tasarım inceleme eğitimleri.',
      en: 'Architecture literacy and design-review training for engineering and IT leads.',
    },
    paymentTrigger: {
      tr: 'Tasarım ödemesi: onaylı mimari ve veri modeli teslimi.',
      en: 'Design payment: approved architecture and data-model package.',
    },
    verification: {
      tr: 'Birlikte çalışabilirlik ve siber güvenlik tasarım kontrolü.',
      en: 'Interoperability and cybersecurity design audit.',
    },
  },
  {
    gate: 4,
    month: { tr: 'Ay 4', en: 'Month 4' },
    title: { tr: 'Teknoloji Paketi ve Tedarik Stratejisi', en: 'Technology Package & Procurement' },
    deliverable: {
      tr: 'Modüler bileşen listesi, siber güvenlik katmanı ve yerelleştirme odaklı tedarik şablonları.',
      en: 'Modular component bill, security layer spec, and localization-ready tender templates.',
    },
    workshop: {
      tr: 'Tedarik ve hukuk ekipleriyle teknik şartname ve risk yönetimi eğitimi.',
      en: 'Specification and risk-allocation workshops with procurement and legal teams.',
    },
    paymentTrigger: {
      tr: 'Onaylı teknoloji paketi ve ihale dokümantasyonu.',
      en: 'Approved technology package and procurement playbook.',
    },
    verification: {
      tr: 'Maliyet-etki dengesi ve tedarikçi bağımsızlığı kontrolü.',
      en: 'Cost-impact review and vendor-lock-in prevention check.',
    },
  },
  {
    gate: 5,
    month: { tr: 'Ay 5', en: 'Month 5' },
    title: { tr: 'Pilot Tasarımı ve Kabul Kriterleri', en: 'Pilot Design & Acceptance Criteria' },
    deliverable: {
      tr: 'Dakka, Chattogram veya Bogura odaklı düşük maliyetli kavram kanıtı (PoC) planı ve test metrikleri.',
      en: 'Low-cost PoC rollout blueprint (Dhaka, Chattogram, or Bogura) with measurable KPIs.',
    },
    workshop: {
      tr: 'Operatör ve bakım ekipleri için ön hazırlık simülasyon ve pilot tatbikatları.',
      en: 'Pre-deployment simulation drills for operators and maintenance teams.',
    },
    paymentTrigger: {
      tr: 'İmzalı pilot uygulama planı ve test/kabul protokolleri.',
      en: 'Signed pilot blueprint and user-acceptance test protocol.',
    },
    verification: {
      tr: 'Ölçülebilir gecikme, kayıp azaltımı ve veri kalitesi hedefleri.',
      en: 'Measurable latency, loss-reduction, and data-quality thresholds.',
    },
  },
  {
    gate: 6,
    month: { tr: 'Ay 6', en: 'Month 6' },
    title: { tr: 'Anahtar Teslim Sözleşme Çerçevesi', en: 'Turnkey Contract Framework' },
    deliverable: {
      tr: 'Tasarıma dayalı uygulama sözleşmesi, bilgi transferi planı ve bağımsız devir kriterleri.',
      en: 'Design-backed execution contract, knowledge-transfer plan, and independent handover gates.',
    },
    workshop: {
      tr: 'Yönetim kurulları ve proje ofisleri için yönetişim ve devir yetkinlik doğrulaması.',
      en: 'Governance and readiness sign-off sessions for executive boards and PMOs.',
    },
    paymentTrigger: {
      tr: 'Nihai yapılandırma kapanışı ve uygulama fazına geçiş onayı.',
      en: 'Final structuring sign-off clearing launch into execution.',
    },
    verification: {
      tr: 'Uygulamaya hazır, tamamen bütçelenmiş ve sahiplenilmiş paket.',
      en: 'Execution-ready, costed, and locally owned transformation package.',
    },
  },
];

export const TRAINING_LAYERS: TrainingLayer[] = [
  {
    index: '01',
    phase: { tr: 'Analiz Aşaması', en: 'Analysis Phase' },
    title: { tr: 'Katılımcı Atölyeler ve Ortak Dil', en: 'Participatory Workshops & Shared Language' },
    summary: {
      tr: 'Paydaşlar gereksinim analizine bizzat katılarak öğrenir. Doğru sorun tanımı ve yerel bağlama uyum sağlanırken değişim direnci erken kırılır.',
      en: 'Stakeholders learn by co-authoring requirements. Accurate problem framing and local fit are secured while organizational resistance drops early.',
    },
    outcome: { tr: 'Yüksek yerel sahiplenme', en: 'Strong local ownership' },
  },
  {
    index: '02',
    phase: { tr: 'Tasarım Aşaması', en: 'Design Phase' },
    title: { tr: 'Tasarım Eğitimleri ve Aşamalı Ödeme', en: 'Design Training & Milestone Payments' },
    summary: {
      tr: 'Ödemeler; mimari doküman, veri modeli, entegrasyon spesifikasyonu ve siber güvenlik tasarımı gibi somut çıktılara bağlanarak aceleci tasarımı engeller.',
      en: 'Payments tie strictly to approved architecture, data models, specs, and security blueprints—making the 30% analysis investment tangible and preventing rushed design.',
    },
    outcome: { tr: 'Ölçülebilir tasarım disiplini', en: 'Verified design discipline' },
  },
  {
    index: '03',
    phase: { tr: 'Uygulama ve Devir', en: 'Build & Handover' },
    title: { tr: 'Yetkinlik Doğrulaması ve Bağımsız İşletme', en: 'Competency Validation & Autonomy' },
    summary: {
      tr: 'Operatörlere, bakım personeline ve yöneticilere uygulamalı eğitim verilir. Devir, sistemin çalışmasıyla değil; kurumun onu bağımsız işletebilmesiyle tamamlanır.',
      en: 'Hands-on training equips operators, maintenance staff, and leaders. Handover closes only when the institution proves it can run the system independently.',
    },
    outcome: { tr: 'Kalıcı kurumsal kapasite', en: 'Enduring institutional autonomy' },
  },
];

export const CLOSING_SECTION = {
  heading: {
    tr: '06. Karar Önerisi ve Stratejik Sonuç',
    en: '06. Executive Recommendation & Mandate',
  },
  body: {
    tr: 'Bangladeş, yüksek maliyetli tekil yatırımlar yerine doğru gereksinim analizi (%30), düşük maliyetli kavram kanıtları ve kanıtlanmış Türkiye tecrübesiyle sınırlı kaynaklarından en yüksek etkiyi elde edebilir. Savunma sanayii, enerji, sağlık, güvenlik ve birlik hazırlık alanlarında dönüşüm mimarlığı hizmeti derhal devreye alınmalı; ArchEvolve’ün çok mimarlı tasarım çerçevesi, ASELSAN’ın sistem entegrasyonu disiplini ve Dr. Başarır’ın CW Enerji, Polin Holding, Menatek, Tommatech ve sağlık Ar-Ge birikimi tek çatı altında birleştirilmelidir.',
    en: 'Rather than committing capital to fragmented high-cost investments, Bangladesh should maximize scarce resources through disciplined requirements analysis (30%), low-cost proofs of concept, and proven Turkish engineering precedents. Transformation architecture should be launched across defense, energy, healthcare, security, and force readiness—uniting ArchEvolve’s multi-architect design framework, ASELSAN’s systems-integration discipline, and Dr. Başarır’s record across CW Enerji, Polin Holding, Menatek, Tommatech, and health R&D.',
  },
  outcome: {
    tr: 'Hedef: 6 aylık yapılandırma sonunda her alan için modüler, anahtar teslim projelere dönüştürülmüş ve ulusal kapasiteye devredilebilir bir dönüşüm mimarisi.',
    en: 'Mandate: Deliver modular, turnkey-ready transformation packages across every priority sector within 6 months—building shared national architectural intelligence.',
  },
  referencesLabel: {
    tr: 'Temel Mimari ve Referans Paydaşlar',
    en: 'Core Architectural & Reference Pillars',
  },
  references: 'ArchEvolve · SymbioNatura · ASELSAN · CW Enerji · Polin Holding · Menatek · Tommatech · SALGINTR · Amanot-Net · TEİAŞ / Hitachi Energy',
};

export function buildPlainTextSummary(mode: LanguageMode): string {
  const trBlock = [
    'BANGLADEŞ DÖNÜŞÜMÜ İÇİN YÖNETİCİ ÖZETİ (TR)',
    'Adaptif Dönüşüm Mimarisi ve 6 Aylık Yapılandırma Modeli',
    '—',
    '• Bağlam: 2026 EAGÜ çıkışı, $40 Mr -> $100 Mr 2030 ihracat hedefi ve yüksek teknoloji sanayi geçişi.',
    '• Temel Tez: Proje bütçesinin ~%30’u gereksinim analizine ayrılmadığında tasarım/uygulama maliyetleri katlanarak büyür. Doğru mimari orkestrasyonla yapılandırma 3 yıl yerine 6 ayda tamamlanır.',
    '• Yöntem: ArchEvolve çok mimarlı tasarım (%46 daha az insan etkileşim yükü), donanım-yazılım ortak tasarımı ve SymbioNatura bütüncül ekosistem yaklaşımı.',
    '• 4 Sektör Paketi: (1) Savunma & Birlik Hazırlık (Forces Goal 2030, Bogura İHA), (2) Enerji (%10 kayıp, %62,5 ithalat, %1,5 -> %20 yenilenebilir), (3) Sağlık (FHIR, SALGINTR ~$100 model), (4) Güvenlik (Amanot-Net, <450 ms, 0.89 mAP@0.5, LoRaWAN).',
    '• Türkiye Referansları: TAM Hangers (Meghna), SANKO/ISKO (DBL, $300M, 4.400 istihdam), EKOS Electric (37 ülke), SALGINTR, Amanot-Net, TEİAŞ/Hitachi, Bogura İHA.',
    '• Liderlik Birikimi: Dr. Ali Cem Başarır — ASELSAN, CW Enerji (ODTÜ GÜNAM, 48 marka), Polin Holding, Menatek, Tommatech, sağlık Ar-Ge, üniversite kuruluşu (2013–2016) ve Antalya Tekno-Park.',
    '• Uygulama Disiplini: 6 kapılı paralel yapılandırma, 3 katmanlı gömülü eğitim, onaylı teslimat karşılığı tasarım ödemeleri ve bağımsız işletme yetkinliğiyle devir.',
  ].join('\n');

  const enBlock = [
    'EXECUTIVE SUMMARY: BANGLADESH TRANSFORMATION (EN)',
    'Adaptive Architecture & 6-Month Structuring Model',
    '—',
    '• Context: 2026 LDC graduation, $40B -> $100B 2030 export vision, and transition to high-tech industry.',
    '• Core Thesis: Underfunding requirements analysis (<30% of budget) causes exponentially higher downstream rework costs. Disciplined parallel orchestration compresses structuring from 3 years to 6 months.',
    '• Methodology: ArchEvolve multi-architect design (up to 46% less review fatigue), concurrent hardware–software co-design, and SymbioNatura holistic ecosystem design.',
    '• 4 Sectoral Packages: (1) Defense & Readiness (Forces Goal 2030, Bogura UAV), (2) Energy (10% T&D loss, 62.5% import reliance, 1.5% -> 20% renewables), (3) Healthcare (FHIR, ~$100 SALGINTR cloud model), (4) Security (Amanot-Net, <450 ms latency, 0.89 mAP@0.5, LoRaWAN).',
    '• Turkish Proof Cases: TAM Hangers (Meghna), SANKO/ISKO (DBL, $300M, 4,400 jobs), EKOS Electric (37 countries), SALGINTR, Amanot-Net, TEİAŞ/Hitachi, Bogura UAV.',
    '• Leadership Credentials: Dr. Ali Cem Başarır — ASELSAN, CW Enerji (ODTÜ GÜNAM, 48 trademarks), Polin Holding, Menatek, Tommatech, health R&D, university founding (2013–2016), and Antalya Tekno-Park.',
    '• Execution Discipline: 6-gate parallel structuring, 3-layer embedded training, milestone-gated design payments, and handover upon verified independent institutional operation.',
  ].join('\n');

  if (mode === 'tr') return trBlock;
  if (mode === 'en') return enBlock;
  return `${trBlock}\n\n${enBlock}`;
}
