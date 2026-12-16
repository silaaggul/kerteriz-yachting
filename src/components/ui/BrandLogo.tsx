import React from 'react';
import './BrandLogo.css';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ tone = 'light', compact = false }) => {
  return (
    <span className={`brand-logo brand-logo--${tone} ${compact ? 'brand-logo--compact' : ''}`}>
      <svg
        className="brand-logo__emblem"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="22" cy="22" r="18.5" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
        <path
          d="M22 2V7.5M22 36.5V42M2 22H7.5M36.5 22H42"
          stroke="#B8965A"
          strokeWidth="1.15"
        />
        <path
          d="M22 9.5L26 22L22 34.5L18 22L22 9.5Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <path d="M22 9.5L26 22H18L22 9.5Z" fill="#B8965A" />
        <circle cx="22" cy="22" r="1.8" fill="currentColor" />
      </svg>
      <span className="brand-logo__text">
        <span className="brand-logo__wordmark">KERTERİZ</span>
        <span className="brand-logo__sub">YACHTING · MARMARİS</span>
      </span>
    </span>
  );
};
