import { useState } from 'react';
import {
  GATE_STEPS,
  ROADMAP_SECTION,
  TRAINING_LAYERS,
  type LanguageMode,
} from '../data/briefContent';
import { BilingualText, pickText } from './BilingualBlock';

interface RoadmapGatesProps {
  mode: LanguageMode;
}

export function RoadmapGates({ mode }: RoadmapGatesProps) {
  const [activeGate, setActiveGate] = useState<number>(1);
  const currentGate = GATE_STEPS.find((g) => g.gate === activeGate) ?? GATE_STEPS[0];
  const singleLang = mode === 'en' ? 'en' : 'tr';

  return (
    <div className="space-y-14">
      {/* Interactive 6-Gate Horizontal Stepper */}
      <div>
        <div
          className="no-print grid grid-cols-2 gap-px bg-[#DFE4E7] border border-[#DFE4E7] sm:grid-cols-3 lg:grid-cols-6"
          role="tablist"
          aria-label={pickText(ROADMAP_SECTION.heading, singleLang)}
        >
          {GATE_STEPS.map((step) => {
            const isSelected = step.gate === activeGate;
            return (
              <button
                key={step.gate}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveGate(step.gate)}
                className={`flex flex-col justify-between px-4 py-4 text-left transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F5132] text-white'
                    : 'bg-white text-[#0F172A] hover:bg-[#F3F5F6]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
                  <span className={isSelected ? 'text-white/80' : 'text-slate-500'}>
                    0{step.gate}
                  </span>
                  <span className={isSelected ? 'text-white' : 'text-[#0F5132]'}>
                    {pickText(step.month, singleLang)}
                  </span>
                </div>
                <div className="mt-3 text-sm font-medium leading-snug">
                  {pickText(step.title, singleLang)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Gate Detail Panel */}
        <div className="no-print border-x border-b border-[#DFE4E7] bg-white px-6 py-8 md:px-10">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#DFE4E7] pb-5">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-[#0F5132]">
                {pickText(currentGate.month, singleLang)} ·{' '}
                {singleLang === 'en' ? `Gate 0${currentGate.gate}` : `Kapı 0${currentGate.gate}`}
              </div>
              <BilingualText
                text={currentGate.title}
                mode={mode}
                as="h3"
                stacked
                className="mt-1 font-serif text-2xl font-semibold text-[#0F172A]"
                secondaryClassName="font-serif text-lg italic text-slate-500"
              />
            </div>
            <div className="font-mono text-xs tabular-nums text-slate-500">
              {currentGate.gate} / 6
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
            <div>
              <dt className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {pickText(ROADMAP_SECTION.detailLabels.deliverable, singleLang)}
              </dt>
              <dd className="text-[15px] leading-relaxed text-[#0F172A]">
                {pickText(currentGate.deliverable, singleLang)}
                {mode === 'both' && (
                  <span className="mt-1 block text-sm text-slate-500">
                    {currentGate.deliverable.en}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {pickText(ROADMAP_SECTION.detailLabels.workshop, singleLang)}
              </dt>
              <dd className="text-[15px] leading-relaxed text-[#0F172A]">
                {pickText(currentGate.workshop, singleLang)}
                {mode === 'both' && (
                  <span className="mt-1 block text-sm text-slate-500">
                    {currentGate.workshop.en}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {pickText(ROADMAP_SECTION.detailLabels.payment, singleLang)}
              </dt>
              <dd className="text-[15px] leading-relaxed text-[#0F5132] font-medium">
                {pickText(currentGate.paymentTrigger, singleLang)}
                {mode === 'both' && (
                  <span className="mt-1 block text-sm font-normal text-slate-500">
                    {currentGate.paymentTrigger.en}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {pickText(ROADMAP_SECTION.detailLabels.verification, singleLang)}
              </dt>
              <dd className="text-[15px] leading-relaxed text-[#0F172A]">
                {pickText(currentGate.verification, singleLang)}
                {mode === 'both' && (
                  <span className="mt-1 block text-sm text-slate-500">
                    {currentGate.verification.en}
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </div>

        {/* Print-only Complete 6-Gate Table */}
        <div className="hidden print-only">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-400">
                <th className="py-2 pr-3 font-semibold">Ay</th>
                <th className="py-2 pr-3 font-semibold">Kapı / Gate</th>
                <th className="py-2 pr-3 font-semibold">Teslimat / Deliverable</th>
                <th className="py-2 font-semibold">Ödeme Eşiği / Payment</th>
              </tr>
            </thead>
            <tbody>
              {GATE_STEPS.map((g) => (
                <tr key={g.gate} className="border-b border-slate-200 align-top">
                  <td className="py-2 pr-3 font-mono">{pickText(g.month, singleLang)}</td>
                  <td className="py-2 pr-3 font-medium">{pickText(g.title, singleLang)}</td>
                  <td className="py-2 pr-3">{pickText(g.deliverable, singleLang)}</td>
                  <td className="py-2">{pickText(g.paymentTrigger, singleLang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Turnkey Note */}
        <p className="mt-5 text-sm leading-relaxed text-slate-600">
          {pickText(ROADMAP_SECTION.turnkeyNote, singleLang)}
          {mode === 'both' && (
            <span className="mt-1 block text-slate-500">
              {ROADMAP_SECTION.turnkeyNote.en}
            </span>
          )}
        </p>
      </div>

      {/* Three-Layer Embedded Training Model */}
      <div className="border-t border-[#DFE4E7] pt-10 print-break-inside-avoid">
        <h3 className="mb-8 font-serif text-2xl font-semibold text-[#0F172A]">
          {pickText(ROADMAP_SECTION.trainingHeading, singleLang)}
          {mode === 'both' && (
            <span className="mt-1 block font-serif text-lg italic text-slate-500">
              {ROADMAP_SECTION.trainingHeading.en}
            </span>
          )}
        </h3>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {TRAINING_LAYERS.map((layer) => (
            <div key={layer.index} className="flex flex-col justify-between border-t border-[#CBD5E1] pt-5">
              <div>
                <div className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                  {layer.index} · {pickText(layer.phase, singleLang)}
                </div>
                <h4 className="font-serif text-xl font-semibold leading-snug text-[#0F172A]">
                  {pickText(layer.title, singleLang)}
                </h4>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
                  {pickText(layer.summary, singleLang)}
                </p>
                {mode === 'both' && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {layer.summary.en}
                  </p>
                )}
              </div>
              <div className="mt-5 font-mono text-xs font-medium text-[#0F5132]">
                {pickText(layer.outcome, singleLang)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
