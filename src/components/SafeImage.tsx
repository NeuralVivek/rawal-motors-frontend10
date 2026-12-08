import { useState } from 'react';
import { isSafeMediaUrl } from '../lib/utils.ts';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  eager = false,
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const safeSrc = isSafeMediaUrl(src);

  if (!safeSrc || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAECEF] to-[#DDE1E7] text-[#141619] rounded-xl select-none px-4 py-3 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-[11px] font-semibold tracking-wider uppercase text-[#64748B]">
          OEM Spec
        </span>
        {fallbackLabel && (
          <span className="text-xs font-semibold text-center mt-1 line-clamp-2 text-[#141619]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
