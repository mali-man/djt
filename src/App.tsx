import { useEffect, useState } from 'react';
import { Check, Copy, Download, Printer } from 'lucide-react';
import {
  ARCHITECTURE_PILLARS,
  ARCHITECTURE_SECTION,
  BRIEF_META,
  CLOSING_SECTION,
  CREDENTIALS,
  CREDENTIALS_NOTE,
  CREDENTIALS_TITLE,
  EVIDENCE_CASES,
  EVIDENCE_SECTION,
  HERO_IMAGE,
  HERO_METRICS,
  NAV_ITEMS,
  ROADMAP_SECTION,
  SECTORS_SECTION,
  THESIS_SECTION,
  buildPlainTextSummary,
  type EvidenceFilter,
  type LanguageMode,
} from './data/briefContent';
import { BilingualText, pickText } from './components/BilingualBlock';
import { ResilientImage } from './components/ResilientImage';
import { RoadmapGates } from './components/RoadmapGates';
import { SectorShowcase } from './components/SectorShowcase';
import { TimelineComparison } from './components/TimelineComparison';
import { downloadExecutiveSummaryPdf } from './utils/exportPdf';

const LANGUAGE_OPTIONS: { id: LanguageMode; label: string }[] = [
  { id: 'tr', label: 'Türkçe' },
  { id: 'en', label: 'English' },
  { id: 'both', label: 'TR · EN' },
];

export default function App() {
  const [langMode, setLangMode] = useState<LanguageMode>('both');
  const [evidenceFilter, setEvidenceFilter] = useState<EvidenceFilter>('all');
  const [copied, setCopied] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const singleLang = langMode === 'en' ? 'en' : 'tr';

  useEffect(() => {
    document.documentElement.lang = langMode === 'en' ? 'en' : 'tr';
    if (langMode === 'tr') {
      document.title = 'Bangladeş Dönüşümü — Yönetici Özeti';
    } else if (langMode === 'en') {
      document.title = 'Bangladesh Transformation — Executive Summary';
    } else {
      document.title = 'Bangladeş Dönüşümü — Yönetici Özeti / Executive Summary';
    }
  }, [langMode]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  const filteredEvidence =
    evidenceFilter === 'all'
      ? EVIDENCE_CASES
      : EVIDENCE_CASES.filter((item) => item.category === evidenceFilter);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (pdfLoading) return;
    setPdfError(null);
    setPdfLoading(true);
    try {
      await downloadExecutiveSummaryPdf(langMode);
    } catch {
      setPdfError(
        singleLang === 'en'
          ? 'Could not generate PDF. Please use Print instead.'
          : 'PDF oluşturulamadı. Lütfen Yazdır seçeneğini deneyin.',
      );
    } finally {
      setPdfLoading(false);
    }
  };

  const handleCopySummary = async () => {
    const payload = buildPlainTextSummary(langMode);
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = payload;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A]">
      {/* Reading Progress Bar */}
      <div
        className="no-print fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-[#0F5132]"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Top Navigation Bar — Strictly 3 Zones */}
      <header className="sticky top-0 z-40 h-14 border-b border-[#DFE4E7] bg-[#FAFAFA]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Single wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-serif text-lg font-semibold tracking-tight text-[#0F172A]"
          >
            {BRIEF_META.brand}
          </a>

          {/* Zone 2: 5 single-line nav links */}
          <nav
            className="no-print hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-[#0F5132] hover:text-[#0F172A]"
              >
                {pickText(item.label, singleLang)}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={pdfLoading}
            className="no-print inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap bg-[#0F172A] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#0F5132] disabled:cursor-wait disabled:opacity-70"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {pdfLoading
                ? singleLang === 'en'
                  ? 'Preparing...'
                  : 'Hazırlanıyor...'
                : singleLang === 'en'
                  ? 'Download PDF'
                  : 'PDF İndir'}
            </span>
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-10 md:px-10 md:pt-14 md:pb-20">
          {/* Editorial Utility Strip: Masthead Metadata + Language Mode Selector */}
          <div className="mb-8 flex flex-col gap-4 border-b border-[#DFE4E7] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs tracking-wide text-slate-500">
              {pickText(BRIEF_META.kicker, singleLang)}
            </div>

            <div className="no-print flex items-center gap-3 self-start sm:self-auto">
              <div
                className="inline-flex items-center border border-[#DFE4E7] bg-white p-0.5"
                role="group"
                aria-label="Language mode"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const isActive = langMode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setLangMode(option.id)}
                      aria-pressed={isActive}
                      className={`whitespace-nowrap shrink-0 cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#0F5132] text-white'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border border-[#DFE4E7] bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:text-[#0F172A]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#0F5132]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? pickText(BRIEF_META.copiedLabel, singleLang)
                    : pickText(BRIEF_META.copyLabel, singleLang)}
                </span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border border-[#DFE4E7] bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:text-[#0F172A]"
              >
                <Printer className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>{singleLang === 'en' ? 'Print' : 'Yazdır'}</span>
              </button>
            </div>
          </div>

          {pdfError && (
            <p
              role="alert"
              className="no-print mb-6 border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs text-slate-700"
            >
              {pdfError}
            </p>
          )}

          {/* Hero Headline & Executive Lead */}
          <div className="mb-10 max-w-4xl">
            <h1 className="font-serif text-[clamp(2.1rem,4.2vw,3.6rem)] font-semibold leading-[1.1] tracking-tight text-[#0F172A]">
              {langMode === 'en' ? BRIEF_META.title.en : BRIEF_META.title.tr}
            </h1>
            {langMode === 'both' && (
              <p className="mt-3 font-serif text-[clamp(1.25rem,2.1vw,1.75rem)] italic leading-snug text-slate-500">
                {BRIEF_META.title.en}
              </p>
            )}
          </div>

          <div className="mb-12">
            <BilingualText
              text={BRIEF_META.lead}
              mode={langMode}
              as="p"
              className="text-base leading-[1.7] text-[#1E293B] md:text-[17px]"
              secondaryClassName="text-slate-600"
            />
          </div>

          {/* Hero Architectural Image */}
          <figure className="mb-12 print-break-inside-avoid">
            <ResilientImage
              src={HERO_IMAGE}
              alt={pickText(BRIEF_META.heroCaption, singleLang)}
              aspectClass="aspect-[16/9]"
              priority
            />
            <figcaption className="mt-2.5 font-serif text-xs italic text-slate-500">
              {pickText(BRIEF_META.heroCaption, singleLang)}
              {langMode === 'both' ? ` — ${BRIEF_META.heroCaption.en}` : ''}
            </figcaption>
          </figure>

          {/* 4-Column Headline Metrics Strip */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-b border-[#DFE4E7] py-8 lg:grid-cols-4 print-break-inside-avoid">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label.en}>
                <div className="font-mono text-2xl font-medium tabular-nums tracking-tight text-[#0F5132] md:text-[26px]">
                  {pickText(metric.value, singleLang)}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                  {pickText(metric.label, singleLang)}
                </div>
                <div className="mt-0.5 text-xs leading-relaxed text-slate-500">
                  {pickText(metric.context, singleLang)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 01: Core Thesis & Cost of Skipped Analysis */}
        <section
          id="thesis"
          className="scroll-mt-20 mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20"
        >
          <div className="mb-10 max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#0F172A] md:text-[34px]">
              {pickText(THESIS_SECTION.heading, singleLang)}
            </h2>
            {langMode === 'both' && (
              <p className="mt-1.5 font-serif text-xl italic text-slate-500">
                {THESIS_SECTION.heading.en}
              </p>
            )}
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {pickText(THESIS_SECTION.subheading, singleLang)}
            </p>
          </div>

          <div className="space-y-8">
            <BilingualText
              text={THESIS_SECTION.paragraph1}
              mode={langMode}
              as="p"
              className="drop-cap text-[16px] leading-[1.8] text-[#1E293B]"
              secondaryClassName="text-slate-600"
            />
            <BilingualText
              text={THESIS_SECTION.paragraph2}
              mode={langMode}
              as="p"
              className="text-[16px] leading-[1.8] text-[#1E293B]"
              secondaryClassName="text-slate-600"
            />
          </div>

          {/* Editorial Pull Quote — Hairline top & bottom only */}
          <figure className="my-14 border-y border-[#CBD5E1] py-10 text-center print-break-inside-avoid">
            <blockquote className="mx-auto max-w-3xl font-serif text-2xl italic leading-snug text-[#0F172A] md:text-[28px]">
              {pickText(THESIS_SECTION.pullQuote, singleLang)}
            </blockquote>
            {langMode === 'both' && (
              <p className="mx-auto mt-4 max-w-3xl font-serif text-lg italic leading-snug text-slate-500">
                {THESIS_SECTION.pullQuote.en}
              </p>
            )}
            <figcaption className="mt-5 font-mono text-xs uppercase tracking-wider text-slate-500">
              {pickText(THESIS_SECTION.pullQuoteMeta, singleLang)}
            </figcaption>
          </figure>

          {/* Timeline & Cost-of-Error Visual Comparison */}
          <TimelineComparison mode={langMode} />
        </section>

        {/* Section 02: Transformation Architecture & Credentials */}
        <section
          id="architecture"
          className="scroll-mt-20 border-t border-[#DFE4E7] bg-[#F3F5F6]/70 py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="mb-12 max-w-3xl">
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#0F172A] md:text-[34px]">
                {pickText(ARCHITECTURE_SECTION.heading, singleLang)}
              </h2>
              {langMode === 'both' && (
                <p className="mt-1.5 font-serif text-xl italic text-slate-500">
                  {ARCHITECTURE_SECTION.heading.en}
                </p>
              )}
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                {pickText(ARCHITECTURE_SECTION.subheading, singleLang)}
              </p>
            </div>

            {/* 3 Architectural Pillars */}
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              {ARCHITECTURE_PILLARS.map((pillar) => (
                <article
                  key={pillar.index}
                  className="flex flex-col justify-between border-t border-[#0F172A]/25 pt-6 print-break-inside-avoid"
                >
                  <div>
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                      <span>{pillar.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pickText(pillar.subtitle, singleLang)}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold leading-snug text-[#0F172A]">
                      {pickText(pillar.title, singleLang)}
                    </h3>
                    {langMode === 'both' && (
                      <p className="mt-1 font-serif text-base italic text-slate-500">
                        {pillar.title.en}
                      </p>
                    )}
                    <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                      {pickText(pillar.summary, singleLang)}
                    </p>
                    {langMode === 'both' && (
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                        {pillar.summary.en}
                      </p>
                    )}
                  </div>
                  <p className="mt-6 border-t border-[#DFE4E7] pt-3.5 text-xs font-medium text-[#0F5132]">
                    {pickText(pillar.highlight, singleLang)}
                  </p>
                </article>
              ))}
            </div>

            {/* Leadership Non-Defense Credentials */}
            <div className="mt-16 border-t border-[#DFE4E7] pt-12 print-break-inside-avoid">
              <div className="mb-8 max-w-3xl">
                <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
                  {pickText(CREDENTIALS_TITLE, singleLang)}
                </h3>
                {langMode === 'both' && (
                  <p className="mt-1 font-serif text-lg italic text-slate-500">
                    {CREDENTIALS_TITLE.en}
                  </p>
                )}
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pickText(CREDENTIALS_NOTE, singleLang)}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
                {CREDENTIALS.map((cred) => (
                  <div
                    key={cred.organization}
                    className="border-t border-[#CBD5E1] pt-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-serif text-lg font-semibold text-[#0F172A]">
                        {cred.organization}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {pickText(cred.domain, singleLang)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {pickText(cred.summary, singleLang)}
                    </p>
                    {langMode === 'both' && (
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                        {cred.summary.en}
                      </p>
                    )}
                    <p className="mt-2 text-xs font-medium text-[#0F5132]">
                      {pickText(cred.relevance, singleLang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Sectoral Transformation Packages */}
        <section
          id="packages"
          className="scroll-mt-20 mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24 print-break-before"
        >
          <div className="mb-10 max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#0F172A] md:text-[34px]">
              {pickText(SECTORS_SECTION.heading, singleLang)}
            </h2>
            {langMode === 'both' && (
              <p className="mt-1.5 font-serif text-xl italic text-slate-500">
                {SECTORS_SECTION.heading.en}
              </p>
            )}
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {pickText(SECTORS_SECTION.subheading, singleLang)}
            </p>
          </div>

          <SectorShowcase mode={langMode} />
        </section>

        {/* Section 04: Proven Turkish Track Record */}
        <section
          id="evidence"
          className="scroll-mt-20 border-t border-[#DFE4E7] bg-white py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-serif text-3xl font-semibold leading-tight text-[#0F172A] md:text-[34px]">
                  {pickText(EVIDENCE_SECTION.heading, singleLang)}
                </h2>
                {langMode === 'both' && (
                  <p className="mt-1.5 font-serif text-xl italic text-slate-500">
                    {EVIDENCE_SECTION.heading.en}
                  </p>
                )}
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                  {pickText(EVIDENCE_SECTION.subheading, singleLang)}
                </p>
              </div>

              {/* Filter Controls */}
              <div
                className="no-print flex flex-wrap items-center gap-1 border border-[#DFE4E7] bg-[#FAFAFA] p-1 self-start lg:self-auto"
                role="group"
                aria-label="Filter proven cases"
              >
                {EVIDENCE_SECTION.filters.map((filter) => {
                  const isActive = evidenceFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setEvidenceFilter(filter.id)}
                      aria-pressed={isActive}
                      className={`whitespace-nowrap shrink-0 cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#0F172A] text-white'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      {pickText(filter.label, singleLang)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Editorial Evidence Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-y border-[#0F172A]/25 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 pr-6 w-[22%]">
                      {pickText(EVIDENCE_SECTION.columns.example, singleLang)}
                    </th>
                    <th className="py-3.5 pr-6 w-[22%]">
                      {pickText(EVIDENCE_SECTION.columns.area, singleLang)}
                    </th>
                    <th className="py-3.5 w-[56%]">
                      {pickText(EVIDENCE_SECTION.columns.outcome, singleLang)}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE4E7]">
                  {filteredEvidence.map((row) => (
                    <tr
                      key={row.id}
                      className="align-top transition-colors hover:bg-[#FAFAFA] print-break-inside-avoid"
                    >
                      <td className="py-5 pr-6">
                        <div className="font-serif text-lg font-semibold text-[#0F172A]">
                          {row.example}
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-[#0F5132]">
                          {pickText(row.pattern, singleLang)}
                        </div>
                      </td>
                      <td className="py-5 pr-6 text-sm text-slate-600">
                        <div>{pickText(row.area, singleLang)}</div>
                        {langMode === 'both' && (
                          <div className="mt-0.5 text-xs text-slate-400">
                            {row.area.en}
                          </div>
                        )}
                      </td>
                      <td className="py-5 text-[15px] leading-relaxed text-[#1E293B]">
                        <div>{pickText(row.outcome, singleLang)}</div>
                        {langMode === 'both' && (
                          <div className="mt-1 text-sm text-slate-500">
                            {row.outcome.en}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 05: 6-Month Stage-Gate Roadmap & Adaptive Training */}
        <section
          id="roadmap"
          className="scroll-mt-20 border-t border-[#DFE4E7] mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24"
        >
          <div className="mb-10 max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#0F172A] md:text-[34px]">
              {pickText(ROADMAP_SECTION.heading, singleLang)}
            </h2>
            {langMode === 'both' && (
              <p className="mt-1.5 font-serif text-xl italic text-slate-500">
                {ROADMAP_SECTION.heading.en}
              </p>
            )}
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {pickText(ROADMAP_SECTION.subheading, singleLang)}
            </p>
          </div>

          <RoadmapGates mode={langMode} />
        </section>

        {/* Section 06: Closing Executive Recommendation (High-Contrast Institutional Band) */}
        <section className="bg-[#0F172A] text-white print-break-inside-avoid">
          <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-20">
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[0.01em] text-white md:text-[36px]">
                {pickText(CLOSING_SECTION.heading, singleLang)}
              </h2>
              {langMode === 'both' && (
                <p className="mt-1.5 font-serif text-xl italic text-slate-300">
                  {CLOSING_SECTION.heading.en}
                </p>
              )}
            </div>

            <div className="mt-8">
              <BilingualText
                text={CLOSING_SECTION.body}
                mode={langMode}
                as="p"
                className="text-[16px] leading-[1.8] text-slate-100"
                secondaryClassName="text-slate-300"
              />
            </div>

            <div className="mt-10 border-t border-white/20 pt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium leading-relaxed text-emerald-200">
                  {pickText(CLOSING_SECTION.outcome, singleLang)}
                </p>
                {langMode === 'both' && (
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {CLOSING_SECTION.outcome.en}
                  </p>
                )}
              </div>

              <div className="no-print flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border border-white/30 px-4 py-2.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-white hover:text-[#0F172A]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copied
                      ? pickText(BRIEF_META.copiedLabel, singleLang)
                      : pickText(BRIEF_META.copyLabel, singleLang)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={pdfLoading}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-white px-4 py-2.5 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:bg-emerald-100 disabled:cursor-wait disabled:opacity-75"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {pdfLoading
                      ? singleLang === 'en'
                        ? 'Preparing...'
                        : 'Hazırlanıyor...'
                      : singleLang === 'en'
                        ? 'Download PDF'
                        : 'PDF İndir'}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5">
              <div className="mb-1 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                {pickText(CLOSING_SECTION.referencesLabel, singleLang)}
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                {CLOSING_SECTION.references}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#DFE4E7] bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <div>
            {BRIEF_META.brand} · {pickText(BRIEF_META.kicker, singleLang)}
          </div>
          <div className="no-print flex flex-wrap items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#0F172A]"
              >
                {pickText(item.label, singleLang)}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
