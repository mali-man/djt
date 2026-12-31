import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  aspectClass = 'aspect-[16/9]',
  className = '',
  priority = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden bg-[#ECEFF1] ${aspectClass} ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EDF1F3] to-[#DDE3E7] px-6 text-center text-slate-600">
          <Building2 className="h-7 w-7 stroke-[1.5] text-[#0F5132]" aria-hidden="true" />
          <p className="max-w-sm text-xs font-medium leading-relaxed">{alt}</p>
        </div>
      )}
    </div>
  );
}
