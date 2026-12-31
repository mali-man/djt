import { COMPARISON_DATA, type LanguageMode } from '../data/briefContent';
import { pickText } from './BilingualBlock';

interface TimelineComparisonProps {
  mode: LanguageMode;
}

export function TimelineComparison({ mode }: TimelineComparisonProps) {
  const activeLang = mode === 'en' ? 'en' : 'tr';
  const showBoth = mode === 'both';

  return (
    <div className="border-t border-b border-[#DFE4E7] py-10 print-break-inside-avoid">
      <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
            {pickText(COMPARISON_DATA.title, activeLang)}
          </h3>
          {showBoth && (
            <p className="mt-1 font-serif text-lg italic text-slate-500">
              {COMPARISON_DATA.title.en}
            </p>
          )}
        </div>
        <p className="max-w-md text-sm text-slate-600">
          {pickText(COMPARISON_DATA.subtitle, activeLang)}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Horizontal Timeline Compression Bars */}
        <div className="space-y-8 lg:col-span-7">
          {/* Traditional 36 Months */}
          <div>
            <div className="mb-2.5 flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-slate-700">
                {showBoth
                  ? `${COMPARISON_DATA.traditionalLabel.tr} / ${COMPARISON_DATA.traditionalLabel.en}`
                  : pickText(COMPARISON_DATA.traditionalLabel, activeLang)}
              </span>
              <span className="font-mono text-xs tabular-nums text-slate-500">
                36 {activeLang === 'en' ? 'mos' : 'ay'}
              </span>
            </div>
            <div className="flex h-11 w-full overflow-hidden border border-[#CBD5E1] bg-white">
              {COMPARISON_DATA.traditionalSteps.map((step, idx) => (
                <div
                  key={step.label.en}
                  style={{ width: `${step.width}%` }}
                  className={`flex items-center justify-center px-2 text-center text-[11px] font-medium leading-tight text-slate-700 ${
                    idx > 0 ? 'border-l border-[#CBD5E1]' : ''
                  } ${idx % 2 === 1 ? 'bg-[#F1F5F9]' : 'bg-[#F8FAFC]'}`}
                >
                  <span className="truncate">{pickText(step.label, activeLang)}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {pickText(COMPARISON_DATA.traditionalCaption, activeLang)}
            </p>
          </div>

          {/* Adaptive 6 Months */}
          <div>
            <div className="mb-2.5 flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-[#0F5132]">
                {showBoth
                  ? `${COMPARISON_DATA.adaptiveLabel.tr} / ${COMPARISON_DATA.adaptiveLabel.en}`
                  : pickText(COMPARISON_DATA.adaptiveLabel, activeLang)}
              </span>
              <span className="font-mono text-xs font-medium tabular-nums text-[#0F5132]">
                6 {activeLang === 'en' ? 'mos (-83%)' : 'ay (-%83)'}
              </span>
            </div>
            <div className="flex h-11 w-full">
              <div className="flex w-[24%] min-w-[180px] sm:min-w-[260px] md:w-[32%] overflow-hidden border border-[#0F5132] bg-[#0F5132] text-white">
                {COMPARISON_DATA.adaptiveSteps.map((step, idx) => (
                  <div
                    key={step.label.en}
                    style={{ width: `${step.width}%` }}
                    className={`flex items-center justify-center px-1.5 text-center text-[10px] font-medium leading-tight ${
                      idx > 0 ? 'border-l border-white/25' : ''
                    }`}
                  >
                    <span className="truncate">{pickText(step.label, activeLang)}</span>
                  </div>
                ))}
              </div>
              <div className="hidden flex-1 items-center border-y border-r border-dashed border-[#CBD5E1] bg-[#F8FAFC]/60 px-4 sm:flex">
                <span className="font-mono text-[11px] tabular-nums text-slate-500">
                  {activeLang === 'en'
                    ? '30 months saved → faster execution & value realization'
                    : '30 ay tasarruf → daha erken uygulama ve katma değer'}
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-600">
              {pickText(COMPARISON_DATA.adaptiveCaption, activeLang)}
            </p>
          </div>
        </div>

        {/* Relative Cost-of-Error Escalation Diagram */}
        <div className="lg:col-span-5 lg:border-l lg:border-[#DFE4E7] lg:pl-10">
          <p className="mb-3 text-xs font-medium text-slate-600">
            {pickText(COMPARISON_DATA.costLegend, activeLang)}
          </p>
          <svg
            viewBox="0 0 360 156"
            className="h-auto w-full"
            role="img"
            aria-label={pickText(COMPARISON_DATA.costLegend, activeLang)}
          >
            {/* Subtle horizontal guidelines */}
            <line x1="20" y1="26" x2="344" y2="26" stroke="#E2E8F0" strokeWidth="1" />
            <line x1="20" y1="62" x2="344" y2="62" stroke="#E2E8F0" strokeWidth="1" />
            <line x1="20" y1="98" x2="344" y2="98" stroke="#E2E8F0" strokeWidth="1" />
            <line x1="20" y1="126" x2="344" y2="126" stroke="#CBD5E1" strokeWidth="1" />

            {/* Late remediation compounding curve */}
            <path
              d="M 38 118 C 110 116, 175 104, 224 72 C 266 44, 300 28, 326 18"
              fill="none"
              stroke="#64748B"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <circle cx="326" cy="18" r="3.5" fill="#64748B" />
            <text x="234" y="21" fontSize="10" fill="#475569" fontFamily="DM Sans, sans-serif">
              {activeLang === 'en' ? 'Skipped analysis' : 'Eksik analiz'}
            </text>

            {/* 30% upfront requirements disciplined curve */}
            <path
              d="M 38 96 C 115 95, 195 92, 240 88 C 282 85, 308 82, 326 80"
              fill="none"
              stroke="#0F5132"
              strokeWidth="2.25"
            />
            <circle cx="38" cy="96" r="3.5" fill="#0F5132" />
            <circle cx="326" cy="80" r="3.5" fill="#0F5132" />
            <text x="46" y="88" fontSize="10" fontWeight="600" fill="#0F5132" fontFamily="IBM Plex Mono, monospace">
              30%
            </text>
            <text x="225" y="106" fontSize="10" fontWeight="500" fill="#0F5132" fontFamily="DM Sans, sans-serif">
              {activeLang === 'en' ? 'Adaptive control' : 'Adaptif kontrol'}
            </text>

            {/* X-axis stage labels */}
            {COMPARISON_DATA.costStages.map((stage, i) => {
              const xPositions = [38, 134, 232, 326];
              return (
                <text
                  key={stage.en}
                  x={xPositions[i]}
                  y="144"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#64748B"
                  fontFamily="DM Sans, sans-serif"
                >
                  {pickText(stage, activeLang)}
                </text>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
