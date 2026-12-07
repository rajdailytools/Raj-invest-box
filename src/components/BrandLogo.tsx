import React, { useId } from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'compact' | 'mark';
  className?: string;
}

export function BrandLogo({ variant = 'full', className = '' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `rib-bg-${uid}`;
  const goldId = `rib-gold-${uid}`;

  const markSize = variant === 'mark' ? 'w-10 h-10' : variant === 'compact' ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${markSize} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={bgId} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#087F5B" />
            <stop offset="100%" stopColor="#0B4F3B" />
          </linearGradient>
          <linearGradient id={goldId} x1="16" y1="46" x2="50" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6A84F" />
            <stop offset="100%" stopColor="#F1D58A" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="15" fill={`url(#${bgId})`} />
        <circle cx="32" cy="32" r="22.5" stroke="#F1D58A" strokeOpacity="0.3" strokeWidth="1.5" />
        <rect x="16" y="38" width="6" height="10" rx="2" fill="#ECFDF5" fillOpacity="0.72" />
        <rect x="26" y="31" width="6" height="17" rx="2" fill="#ECFDF5" fillOpacity="0.88" />
        <rect x="36" y="24" width="6" height="24" rx="2" fill={`url(#${goldId})`} />
        <path
          d="M16 32L29 24L38 20L48 14M48 14H40M48 14V22"
          stroke={`url(#${goldId})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {variant !== 'mark' && (
        <span
          className={`font-bold tracking-tight leading-none text-[#152D27] dark:text-[#ECF6F2] ${
            variant === 'compact' ? 'text-[17px]' : 'text-[19px]'
          }`}
        >
          Raj<span className="text-[#087F5B] dark:text-[#10A37F]">Invest</span>
          <span className="text-[#B5872E] dark:text-[#F1D58A]">Box</span>
        </span>
      )}
    </span>
  );
}
