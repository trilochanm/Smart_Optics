import React from 'react';

interface BrandLogoProps {
  name: string;
  className?: string;
}

export default function BrandLogo({ name, className = '' }: BrandLogoProps) {
  const key = name.trim().toLowerCase();

  if (key.includes('ray-ban') || key.includes('rayban')) {
    return (
      <svg viewBox="0 0 180 64" className={`w-32 h-12 ${className}`} aria-label="Ray-Ban">
        <rect x="14" y="8" width="152" height="48" rx="8" fill="#E31837" />
        <text
          x="90"
          y="41"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="26"
          letterSpacing="-0.5"
        >
          Ray-Ban
        </text>
      </svg>
    );
  }

  if (key.includes('tom ford')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Tom Ford">
        <text
          x="90"
          y="34"
          textAnchor="middle"
          fill="#111827"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="20"
          letterSpacing="3.5"
        >
          TOM FORD
        </text>
      </svg>
    );
  }

  if (key.includes('gucci')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Gucci">
        <text
          x="90"
          y="36"
          textAnchor="middle"
          fill="#111827"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="600"
          fontSize="24"
          letterSpacing="5"
        >
          GUCCI
        </text>
      </svg>
    );
  }

  if (key.includes('prada')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Prada">
        <text
          x="90"
          y="34"
          textAnchor="middle"
          fill="#111827"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="23"
          letterSpacing="4.5"
        >
          PRADA
        </text>
        <text
          x="90"
          y="48"
          textAnchor="middle"
          fill="#4B5563"
          fontFamily="system-ui, sans-serif"
          fontWeight="600"
          fontSize="8"
          letterSpacing="3"
        >
          MILANO
        </text>
      </svg>
    );
  }

  if (key.includes('versace')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Versace">
        <text
          x="90"
          y="35"
          textAnchor="middle"
          fill="#111827"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="21"
          letterSpacing="4"
        >
          VERSACE
        </text>
      </svg>
    );
  }

  if (key.includes('burberry')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Burberry">
        <text
          x="90"
          y="34"
          textAnchor="middle"
          fill="#111827"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="19"
          letterSpacing="3.5"
        >
          BURBERRY
        </text>
      </svg>
    );
  }

  if (key.includes('essilor')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Essilor">
        <path
          d="M28,28 A14,14 0 1,1 52,36"
          fill="none"
          stroke="#0072CE"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <text
          x="104"
          y="35"
          textAnchor="middle"
          fill="#004C97"
          fontFamily="system-ui, sans-serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="0.5"
        >
          essilor
        </text>
      </svg>
    );
  }

  if (key.includes('zeiss')) {
    return (
      <svg viewBox="0 0 120 64" className={`w-24 h-12 ${className}`} aria-label="ZEISS">
        <path d="M26,8 L94,8 L94,38 Q94,54 60,58 Q26,54 26,38 Z" fill="#00509E" />
        <text
          x="60"
          y="36"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="system-ui, sans-serif"
          fontWeight="800"
          fontSize="17"
          letterSpacing="1.5"
        >
          ZEISS
        </text>
      </svg>
    );
  }

  if (key.includes('oakley')) {
    return (
      <svg viewBox="0 0 160 60" className={`w-32 h-12 ${className}`} aria-label="Oakley">
        <ellipse
          cx="80"
          cy="22"
          rx="26"
          ry="11"
          fill="none"
          stroke="#111827"
          strokeWidth="4.5"
        />
        <text
          x="80"
          y="49"
          textAnchor="middle"
          fill="#111827"
          fontFamily="system-ui, sans-serif"
          fontWeight="800"
          fontSize="12"
          letterSpacing="4"
        >
          OAKLEY
        </text>
      </svg>
    );
  }

  if (key.includes('maui jim')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Maui Jim">
        <text
          x="90"
          y="36"
          textAnchor="middle"
          fill="#0F4C81"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="24"
        >
          Maui Jim
        </text>
      </svg>
    );
  }

  if (key.includes('transitions')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Transitions">
        <circle cx="30" cy="28" r="10" fill="#163A63" />
        <path d="M30,18 A10,10 0 0,1 30,38 Z" fill="#3898D8" />
        <text
          x="104"
          y="34"
          textAnchor="middle"
          fill="#163A63"
          fontFamily="system-ui, sans-serif"
          fontWeight="700"
          fontSize="18"
          letterSpacing="0.5"
        >
          Transitions
        </text>
      </svg>
    );
  }

  if (key.includes('carrera')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Carrera">
        <text
          x="90"
          y="36"
          textAnchor="middle"
          fill="#C8102E"
          fontFamily="system-ui, sans-serif"
          fontStyle="italic"
          fontWeight="900"
          fontSize="22"
          letterSpacing="2"
        >
          CARRERA
        </text>
      </svg>
    );
  }

  if (key.includes('lindberg')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Lindberg">
        <text
          x="90"
          y="34"
          textAnchor="middle"
          fill="#111827"
          fontFamily="system-ui, sans-serif"
          fontWeight="300"
          fontSize="19"
          letterSpacing="4.5"
        >
          LINDBERG
        </text>
      </svg>
    );
  }

  if (key.includes('hoya')) {
    return (
      <svg viewBox="0 0 160 56" className={`w-32 h-11 ${className}`} aria-label="HOYA">
        <text
          x="80"
          y="36"
          textAnchor="middle"
          fill="#0066B3"
          fontFamily="system-ui, sans-serif"
          fontWeight="900"
          fontSize="24"
          letterSpacing="3"
        >
          HOYA
        </text>
      </svg>
    );
  }

  if (key.includes('persol')) {
    return (
      <svg viewBox="0 0 180 56" className={`w-36 h-11 ${className}`} aria-label="Persol">
        <text
          x="90"
          y="36"
          textAnchor="middle"
          fill="#111827"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="25"
          letterSpacing="1"
        >
          Persol
        </text>
      </svg>
    );
  }

  return (
    <span className={`text-lg font-extrabold tracking-tight text-[#163A63] ${className}`}>
      {name}
    </span>
  );
}
