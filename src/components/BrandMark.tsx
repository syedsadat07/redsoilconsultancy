import React, { useState } from 'react';

export const BrandMark: React.FC<{ size?: number }> = ({ size = 34 }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className="shrink-0 rounded-[10px] bg-gradient-to-br from-[#D46045] to-[#A83E26] flex items-center justify-center shadow-xs"
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.72)}
        height={Math.round(size * 0.72)}
        viewBox="0 0 32 32"
        fill="none"
      >
        {/* Architectural roof & interior portal */}
        <path
          d="M6.5 15L16 6.5L25.5 15"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 13V20.5M22.5 13V20.5"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M13.5 20.5V15.5C13.5 14.1 14.6 13 16 13C17.4 13 18.5 14.1 18.5 15.5V20.5"
          stroke="#F7DFD8"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Layered red soil strata foundation */}
        <path
          d="M5.5 23C9.5 21.5 12.8 21.5 16 23C19.2 24.5 22.5 24.5 26.5 23"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M7.8 26.5C11.2 25.3 13.7 25.3 16 26.5C18.3 27.7 20.8 27.7 24.2 26.5"
          stroke="#F7DFD8"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

interface BrandLockupProps {
  compact?: boolean;
  onClick?: () => void;
}

export const BrandLockup: React.FC<BrandLockupProps> = ({ compact = false, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none min-w-0 w-full"
    >
      <BrandMark size={compact ? 28 : 34} />
      <div className="leading-tight min-w-0 flex-1">
        <div
          className={`font-display font-bold tracking-[-0.02em] text-[#161616] truncate ${
            compact ? 'text-[12.5px] sm:text-[14px]' : 'text-[13.5px]'
          }`}
        >
          <span className="text-[#C8543A]">Red Soil</span> <span>Consultancy</span>
        </div>
        <div
          className={`text-[10.5px] leading-[1.25] text-[#6E6A64] truncate ${
            compact ? 'hidden sm:block' : ''
          }`}
        >
          Interior design consultancy
        </div>
      </div>
    </button>
  );
};

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`bg-gradient-to-br from-[#EDE7DF] via-[#E2D9CE] to-[#D4C7B8] flex items-center justify-center text-[#57534E] text-xs font-medium ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="px-3 text-center opacity-75">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
