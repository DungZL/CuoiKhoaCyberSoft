import React, { useId } from 'react';

interface BrandLogoProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  title = 'CYBERSOFT',
  subtitle = 'HỌC VIỆN CÔNG NGHỆ',
  compact = false,
  inverted = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const bgGradId = `cs-bg-${uid}`;
  const accentGradId = `cs-acc-${uid}`;

  return (
    <span className={`brand-logo ${inverted ? 'brand-logo--inverted' : ''}`}>
      <span className="brand-logo__emblem" aria-hidden="true">
        <svg
          width={compact ? 36 : 42}
          height={compact ? 36 : 42}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id={bgGradId}
              x1="4"
              y1="4"
              x2="44"
              y2="44"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="52%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
            <linearGradient
              id={accentGradId}
              x1="15"
              y1="14"
              x2="36"
              y2="35"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#FDBA74" />
            </linearGradient>
          </defs>
          <path
            d="M24 3L41.5 13.1V34.9L24 45L6.5 34.9V13.1L24 3Z"
            fill={`url(#${bgGradId})`}
          />
          <path
            d="M24 4.6L40.1 13.9V34.1L24 43.4L7.9 34.1V13.9L24 4.6Z"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.2"
          />
          <path
            d="M32.2 18.6C30.4 16.2 27.5 14.8 24.1 14.8C18.5 14.8 14.2 19 14.2 24.2C14.2 29.4 18.5 33.6 24.1 33.6C27.7 33.6 30.7 32 32.5 29.3"
            stroke={`url(#${accentGradId})`}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M25.5 24.2H34.5M34.5 24.2L30.8 20.6M34.5 24.2L30.8 27.8"
            stroke="#FDBA74"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="brand-logo__text">
        <span className="brand-logo__title">
          {title === 'CYBERSOFT' ? (
            <>
              CYBER<span className="brand-logo__title-accent">SOFT</span>
            </>
          ) : (
            title
          )}
        </span>
        <span className="brand-logo__sub">{subtitle}</span>
      </span>
    </span>
  );
};
