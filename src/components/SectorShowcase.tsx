import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SECTOR_PACKAGES,
  SECTORS_SECTION,
  type LanguageMode,
  type SectorId,
} from '../data/briefContent';
import { BilingualText, pickText } from './BilingualBlock';
import { ResilientImage } from './ResilientImage';

interface SectorShowcaseProps {
  mode: LanguageMode;
}

export function SectorShowcase({ mode }: SectorShowcaseProps) {
  const [activeId, setActiveId] = useState<SectorId>('defense');
  const activeSector =
    SECTOR_PACKAGES.find((sector) => sector.id === activeId) ?? SECTOR_PACKAGES[0];
  const singleLang = mode === 'en' ? 'en' : 'tr';

  return (
    <div>
      {/* Interactive Sector Tabs */}
      <div
        className="no-print mb-10 flex flex-wrap items-center gap-1 border-b border-[#DFE4E7]"
        role="tablist"
        aria-label={pickText(SECTORS_SECTION.heading, singleLang)}
      >
        {SECTOR_PACKAGES.map((sector) => {
          const isActive = sector.id === activeId;
          return (
            <button
              key={sector.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(sector.id)}
              className={`relative whitespace-nowrap shrink-0 px-4 py-3.5 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                isActive
                  ? 'text-[#0F5132]'
                  : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              <span className="mr-2 font-mono text-xs tabular-nums opacity-70">
                {sector.index}
              </span>
              {mode === 'both'
                ? `${sector.tabLabel.tr} / ${sector.tabLabel.en}`
                : pickText(sector.tabLabel, singleLang)}
              {isActive && (
                <span
                  className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#0F5132]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Sector Detail (Interactive Screen View) */}
      <article className="no-print grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col lg:col-span-5">
          <ResilientImage
            src={activeSector.image}
            alt={pickText(activeSector.imageAlt, singleLang)}
            aspectClass="aspect-[4/3]"
            className="lg:h-full lg:aspect-auto"
          />
          <p className="mt-2.5 font-serif text-xs italic text-slate-500">
            {pickText(activeSector.figureCaption, singleLang)}
          </p>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
              <span>{activeSector.index}</span>
              <span aria-hidden="true">·</span>
              <span>{pickText(activeSector.framework, singleLang)}</span>
            </div>

            <BilingualText
              text={activeSector.name}
              mode={mode}
              as="h3"
              stacked
              className="font-serif text-3xl font-semibold leading-tight text-[#0F172A]"
              secondaryClassName="font-serif text-xl italic text-slate-500"
            />

            {/* Sector Metrics Strip */}
            <div className="my-7 grid grid-cols-3 gap-4 border-y border-[#DFE4E7] py-5">
              {activeSector.metrics.map((metric) => (
                <div key={metric.value + metric.label.en}>
                  <div className="font-mono text-xl font-medium tabular-nums text-[#0F172A] sm:text-2xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-slate-500">
                    {pickText(metric.label, singleLang)}
                  </div>
                </div>
              ))}
            </div>

            {/* Challenge */}
            <div className="mb-6">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {pickText(SECTORS_SECTION.challengeLabel, singleLang)}
              </h4>
              <BilingualText
                text={activeSector.challenge}
                mode={mode}
                stacked
                className="text-[15px] leading-relaxed text-[#1E293B]"
                secondaryClassName="text-sm leading-relaxed text-slate-500"
              />
            </div>

            {/* Deliverables */}
            <div className="mb-6">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {pickText(SECTORS_SECTION.deliverablesLabel, singleLang)}
              </h4>
              <ol className="space-y-2.5">
                {activeSector.deliverables.map((item, idx) => (
                  <li key={item.en} className="grid grid-cols-[24px_1fr] gap-2 text-[15px] leading-relaxed text-[#0F172A]">
                    <span className="font-mono text-xs tabular-nums text-[#0F5132] pt-1">
                      0{idx + 1}.
                    </span>
                    <div>
                      <span>{pickText(item, singleLang)}</span>
                      {mode === 'both' && (
                        <span className="mt-0.5 block text-sm text-slate-500">
                          {item.en}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Anchor Proof */}
          <div className="border-t border-[#DFE4E7] pt-4 text-sm text-slate-700">
            <span className="font-semibold text-[#0F5132]">
              {pickText(SECTORS_SECTION.proofLabel, singleLang)}:{' '}
            </span>
            <span>{pickText(activeSector.proofAnchor, singleLang)}</span>
            {mode === 'both' && (
              <span className="mt-1 block text-xs text-slate-500">
                {activeSector.proofAnchor.en}
              </span>
            )}
          </div>
        </div>
      </article>

      {/* Compact All-Sector Matrix (Clickable on screen + complete summary for print) */}
      <div className="mt-14 border-t border-[#DFE4E7] pt-8">
        <h4 className="mb-5 text-xs font-semibold uppercase tracking-wider text-slate-500">
          {pickText(SECTORS_SECTION.matrixHeading, singleLang)}
        </h4>
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-4">
          {SECTOR_PACKAGES.map((sector) => {
            const isSelected = sector.id === activeId;
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveId(sector.id)}
                className={`group flex flex-col justify-between border-t pt-4 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#0F5132]'
                    : 'border-[#DFE4E7] hover:border-slate-400'
                }`}
              >
                <div>
                  <div className="mb-1.5 flex items-center justify-between font-mono text-xs tabular-nums text-slate-500">
                    <span>{sector.index}</span>
                    <ArrowRight
                      className={`no-print h-3.5 w-3.5 transition-transform duration-150 ${
                        isSelected
                          ? 'translate-x-0.5 text-[#0F5132]'
                          : 'text-slate-400 group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-serif text-lg font-semibold text-[#0F172A]">
                    {pickText(sector.name, singleLang)}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {pickText(sector.proofAnchor, singleLang)}
                  </p>
                </div>
                <div className="mt-3 font-mono text-xs font-medium tabular-nums text-[#0F5132]">
                  {sector.metrics.map((m) => m.value).join(' · ')}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Print-Only Full Details for All 4 Sectors */}
      <div className="hidden print-only mt-10 space-y-8">
        {SECTOR_PACKAGES.map((sector) => (
          <div key={sector.id} className="border-t border-slate-300 pt-5 print-break-inside-avoid">
            <div className="mb-1 font-mono text-xs text-slate-500">
              {sector.index} · {pickText(sector.framework, singleLang)}
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#0F172A]">
              {pickText(sector.name, singleLang)}
              {mode === 'both' ? ` / ${sector.name.en}` : ''}
            </h3>
            <p className="mt-2 text-sm text-slate-700">
              {pickText(sector.challenge, singleLang)}
            </p>
            <ul className="mt-3 space-y-1 text-sm text-slate-800">
              {sector.deliverables.map((item, idx) => (
                <li key={item.en}>
                  {idx + 1}. {pickText(item, singleLang)}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-600">
              <strong>{pickText(SECTORS_SECTION.proofLabel, singleLang)}:</strong>{' '}
              {pickText(sector.proofAnchor, singleLang)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
