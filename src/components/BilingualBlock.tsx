import type { LanguageMode, LocalizedText } from '../data/briefContent';

interface BilingualTextProps {
  text: LocalizedText;
  mode: LanguageMode;
  className?: string;
  secondaryClassName?: string;
  stacked?: boolean;
  as?: 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'blockquote';
}

export function pickText(text: LocalizedText, mode: LanguageMode): string {
  return mode === 'en' ? text.en : text.tr;
}

export function BilingualText({
  text,
  mode,
  className = '',
  secondaryClassName = 'text-slate-600',
  stacked = false,
  as = 'div',
}: BilingualTextProps) {
  const Tag = as;

  if (mode !== 'both') {
    return (
      <Tag className={className}>
        {mode === 'en' ? text.en : text.tr}
      </Tag>
    );
  }

  if (stacked) {
    return (
      <Tag className="space-y-1.5">
        <span className={`block ${className}`}>{text.tr}</span>
        <span className={`block ${secondaryClassName}`}>{text.en}</span>
      </Tag>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
      <div>
        <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
          TR
        </span>
        <Tag className={className}>{text.tr}</Tag>
      </div>
      <div className="md:border-l md:border-[#DFE4E7] md:pl-10">
        <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
          EN
        </span>
        <Tag className={`${className} ${secondaryClassName}`}>{text.en}</Tag>
      </div>
    </div>
  );
}
