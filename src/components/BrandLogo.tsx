import React from 'react';

interface BrandLogoProps {
  name: string;
  className?: string;
}

const BRAND_IMAGE_MAP: Record<string, string> = {
  armani: '/images/brands/armani.png',
  'emporio armani': '/images/brands/armani.png',
  'giorgio armani': '/images/brands/armani.png',
  vogue: '/images/brands/vogue.png',
  'vogue eyewear': '/images/brands/vogue.png',
  versace: '/images/brands/versace.png',
  'tom ford': '/images/brands/tomford.png',
  tomford: '/images/brands/tomford.png',
  skechers: '/images/brands/skechers.png',
  'ray-ban': '/images/brands/rayban.png',
  rayban: '/images/brands/rayban.png',
  'ray-ban meta': '/images/brands/rayban-meta.png',
  'ray-ban meta glasses': '/images/brands/rayban-meta.png',
  prada: '/images/brands/prada.png',
  polo: '/images/brands/polo.png',
  'polo ralph lauren': '/images/brands/polo.png',
  oakley: '/images/brands/oakley.png',
  guess: '/images/brands/guess.png',
  coach: '/images/brands/coach.png',
  burberry: '/images/brands/burberry.png',
  gucci: '/images/brands/gucci.png',
};

const BRAND_HREF_MAP: Record<string, string> = {
  armani: '/designer-eyeglasses-mississauga/giorgio-armani-eyewear-mississauga',
  'emporio armani': '/designer-eyeglasses-mississauga/giorgio-armani-eyewear-mississauga',
  'giorgio armani': '/designer-eyeglasses-mississauga/giorgio-armani-eyewear-mississauga',
  vogue: '/designer-eyeglasses-mississauga/vogue-eyewear-mississauga',
  'vogue eyewear': '/designer-eyeglasses-mississauga/vogue-eyewear-mississauga',
  versace: '/designer-eyeglasses-mississauga/versace-eyewear-mississauga',
  'tom ford': '/designer-eyeglasses-mississauga/tom-ford-eyewear-mississauga',
  tomford: '/designer-eyeglasses-mississauga/tom-ford-eyewear-mississauga',
  skechers: '/designer-eyeglasses-mississauga/skechers-eyewear-mississauga',
  'ray-ban': '/designer-eyeglasses-mississauga/ray-ban-eyewear-mississauga',
  rayban: '/designer-eyeglasses-mississauga/ray-ban-eyewear-mississauga',
  'ray-ban meta': '/designer-eyeglasses-mississauga/ray-ban-meta-glasses-mississauga',
  'ray-ban meta glasses': '/designer-eyeglasses-mississauga/ray-ban-meta-glasses-mississauga',
  prada: '/designer-eyeglasses-mississauga/prada-eyewear-mississauga',
  polo: '/designer-eyeglasses-mississauga/polo-eyewear-mississauga',
  'polo ralph lauren': '/designer-eyeglasses-mississauga/polo-eyewear-mississauga',
  oakley: '/designer-eyeglasses-mississauga/oakley-eyewear-mississauga',
  guess: '/designer-eyeglasses-mississauga/guess-eyewear-mississauga',
  coach: '/designer-eyeglasses-mississauga/coach-eyewear-mississauga',
  burberry: '/designer-eyeglasses-mississauga/burberry-eyewear-mississauga',
  gucci: '/designer-eyeglasses-mississauga/gucci-eyewear-mississauga',
};

export function getBrandHref(name: string): string | null {
  return BRAND_HREF_MAP[name.trim().toLowerCase()] ?? null;
}

export function BrandLogo({ name, className = '' }: BrandLogoProps) {
  const key = name.trim().toLowerCase();
  const src = BRAND_IMAGE_MAP[key];

  if (src) {
    return (
      <img
        src={src}
        alt={`${name} eyewear logo`}
        className={`max-h-14 w-auto object-contain select-none ${className}`}
        loading="lazy"
      />
    );
  }

  return (
    <span className={`font-display font-bold text-lg tracking-wide text-[#163A63] ${className}`}>
      {name}
    </span>
  );
}

export default BrandLogo;
