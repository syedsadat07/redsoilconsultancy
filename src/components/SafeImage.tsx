import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  badge?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({ src, alt, className = '', badge }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#F5F5F7] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F5F5F7] p-4 text-center">
          <span className="font-display text-sm font-semibold text-[#161616]">Red Soil Consultancy</span>
          <span className="mt-1 text-xs text-[#6F6F74] line-clamp-2">{alt}</span>
        </div>
      )}
      {badge && (
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-grotesk text-[11px] font-medium text-[#1D1D1F] backdrop-blur-xs border border-[#1D1D1F]/10">
          {badge}
        </span>
      )}
    </div>
  );
};
