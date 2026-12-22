'use client';

import React, { useState } from 'react';

type TintKey = 'grey' | 'brown' | 'green' | 'rose' | 'blue-mirror';
type FaceKey = 'round' | 'oval' | 'square' | 'heart';

const TINTS: {
  key: TintKey;
  label: string;
  swatch: string;
  lensFill: string;
  lensOpacity: number;
  sceneFilter: string;
  description: string;
}[] = [
  {
    key: 'grey',
    label: 'Grey',
    swatch: '#5B6470',
    lensFill: '#4B5563',
    lensOpacity: 0.78,
    sceneFilter: 'brightness(0.88) contrast(1.04)',
    description: 'keeps colours true while cutting overall brightness — a great all-rounder.',
  },
  {
    key: 'brown',
    label: 'Brown',
    swatch: '#7C4D2B',
    lensFill: '#7C4D2B',
    lensOpacity: 0.74,
    sceneFilter: 'sepia(0.28) contrast(1.12) saturate(1.15)',
    description: 'boosts contrast and depth perception — ideal for driving and partly cloudy days.',
  },
  {
    key: 'green',
    label: 'Green',
    swatch: '#3B5E48',
    lensFill: '#2F5740',
    lensOpacity: 0.76,
    sceneFilter: 'hue-rotate(-8deg) contrast(1.08) brightness(0.92)',
    description: 'softens glare while preserving natural colour balance for everyday outdoor wear.',
  },
  {
    key: 'rose',
    label: 'Rose',
    swatch: '#B46A7A',
    lensFill: '#B35D74',
    lensOpacity: 0.65,
    sceneFilter: 'sepia(0.14) hue-rotate(-25deg) contrast(1.12)',
    description: 'enhances visual detail and eases eye strain in bright or variable light.',
  },
  {
    key: 'blue-mirror',
    label: 'Blue mirror',
    swatch: '#2E669E',
    lensFill: '#2563A6',
    lensOpacity: 0.78,
    sceneFilter: 'contrast(1.1) saturate(1.15) brightness(0.9)',
    description: 'reflects intense overhead glare off water, snow and sunny roads.',
  },
];

const FACE_SHAPES: {
  key: FaceKey;
  label: string;
  facePath: string;
  recommendations: {
    name: string;
    desc: string;
    frameType: 'rectangle' | 'cateye' | 'round' | 'aviator' | 'wayfarer';
  }[];
}[] = [
  {
    key: 'round',
    label: 'Round',
    facePath: 'M55,18 C82,18 96,38 96,65 C96,92 82,112 55,112 C28,112 14,92 14,65 C14,38 28,18 55,18 Z',
    recommendations: [
      {
        name: 'Rectangle',
        desc: 'Angular lines add definition to soft curves.',
        frameType: 'rectangle',
      },
      {
        name: 'Cat-eye',
        desc: 'Upswept corners lift and lengthen the face.',
        frameType: 'cateye',
      },
    ],
  },
  {
    key: 'oval',
    label: 'Oval',
    facePath: 'M55,12 C78,12 91,34 91,65 C91,96 76,118 55,118 C34,118 19,96 19,65 C19,34 32,12 55,12 Z',
    recommendations: [
      {
        name: 'Wayfarer',
        desc: 'Balanced proportions suit almost any bold or classic silhouette.',
        frameType: 'wayfarer',
      },
      {
        name: 'Round',
        desc: 'Soft circular rims echo natural symmetry with a refined look.',
        frameType: 'round',
      },
    ],
  },
  {
    key: 'square',
    label: 'Square',
    facePath: 'M24,18 L86,18 Q95,18 95,28 L95,94 Q95,112 75,114 L35,114 Q15,112 15,94 L15,28 Q15,18 24,18 Z',
    recommendations: [
      {
        name: 'Round',
        desc: 'Curved edges gently soften a strong jawline and forehead.',
        frameType: 'round',
      },
      {
        name: 'Aviator',
        desc: 'Teardrop lenses bring effortless balance to angular features.',
        frameType: 'aviator',
      },
    ],
  },
  {
    key: 'heart',
    label: 'Heart',
    facePath: 'M55,20 C78,12 96,28 94,52 C92,76 72,102 55,116 C38,102 18,76 16,52 C14,28 32,12 55,20 Z',
    recommendations: [
      {
        name: 'Round',
        desc: 'Light, curved frames balance a wider brow and narrower chin.',
        frameType: 'round',
      },
      {
        name: 'Aviator',
        desc: 'Wider lower rims draw attention evenly down the face.',
        frameType: 'aviator',
      },
    ],
  },
];

function FrameSilhouette({ type }: { type: string }) {
  if (type === 'rectangle') {
    return (
      <svg viewBox="0 0 92 34" className="w-16 h-7 shrink-0 text-[#163A63]">
        <rect x="6" y="7" width="33" height="20" rx="4" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
        <rect x="53" y="7" width="33" height="20" rx="4" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
        <path d="M39,14 Q46,11 53,14" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <line x1="2" y1="13" x2="6" y2="13" stroke="currentColor" strokeWidth="2.2" />
        <line x1="86" y1="13" x2="90" y2="13" stroke="currentColor" strokeWidth="2.2" />
      </svg>
    );
  }
  if (type === 'cateye') {
    return (
      <svg viewBox="0 0 92 34" className="w-16 h-7 shrink-0 text-[#163A63]">
        <path d="M4,9 Q22,12 39,13 Q38,27 22,27 Q8,27 4,9 Z" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
        <path d="M88,9 Q70,12 53,13 Q54,27 70,27 Q84,27 88,9 Z" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
        <path d="M39,15 Q46,12 53,15" fill="none" stroke="currentColor" strokeWidth="2.2" />
      </svg>
    );
  }
  if (type === 'round') {
    return (
      <svg viewBox="0 0 92 34" className="w-16 h-7 shrink-0 text-[#163A63]">
        <circle cx="24" cy="17" r="12" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="68" cy="17" r="12" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
        <path d="M36,16 Q46,12 56,16" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <line x1="6" y1="15" x2="12" y2="15" stroke="currentColor" strokeWidth="2.2" />
        <line x1="80" y1="15" x2="86" y2="15" stroke="currentColor" strokeWidth="2.2" />
      </svg>
    );
  }
  if (type === 'aviator') {
    return (
      <svg viewBox="0 0 92 34" className="w-16 h-7 shrink-0 text-[#163A63]">
        <path d="M7,9 L39,9 Q40,28 24,28 Q8,28 7,9 Z" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
        <path d="M53,9 L85,9 Q84,28 68,28 Q52,28 53,9 Z" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
        <line x1="37" y1="9" x2="55" y2="9" stroke="currentColor" strokeWidth="2.2" />
        <path d="M39,14 Q46,12 53,14" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 92 34" className="w-16 h-7 shrink-0 text-[#163A63]">
      <path d="M6,8 L40,9 Q38,27 23,27 Q9,27 6,8 Z" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
      <path d="M86,8 L52,9 Q54,27 69,27 Q83,27 86,8 Z" fill="#E3F0FB" stroke="currentColor" strokeWidth="2.2" />
      <path d="M40,12 Q46,10 52,12" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export default function EyewearInteractiveTools() {
  const [tintKey, setTintKey] = useState<TintKey>('grey');
  const [faceKey, setFaceKey] = useState<FaceKey>('round');

  const activeTint = TINTS.find((t) => t.key === tintKey) || TINTS[0];
  const activeFace = FACE_SHAPES.find((f) => f.key === faceKey) || FACE_SHAPES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      {/* Left Interactive Card: Try a Sunglass Tint */}
      <div className="bg-white rounded-[24px] border border-[#DCE8F4] p-5 sm:p-8 shadow-2xs flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-[#163A63]">Try a sunglass tint</h3>
          <p className="text-sm text-[#516378] mt-1">
            Tap a colour to see how each lens changes the view.
          </p>

          {/* Interactive Scenic Preview + Sunglasses Lens Overlay */}
          <div className="mt-5 relative rounded-2xl overflow-hidden bg-[#D9EBF7] aspect-[16/9] flex items-center justify-center">
            {/* Soft Scenic Landscape Background (Filtered by Selected Tint) */}
            <svg
              viewBox="0 0 480 260"
              className="absolute inset-0 w-full h-full object-cover transition-all duration-300"
              style={{ filter: activeTint.sceneFilter }}
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="480" height="260" fill="#CFE4F2" />
              <circle cx="355" cy="72" r="34" fill="#F6DFC4" />
              <path
                d="M0,185 Q120,120 260,165 T480,150 L480,260 L0,260 Z"
                fill="#A8CBB3"
              />
              <path
                d="M0,205 Q170,155 340,190 T480,178 L480,260 L0,260 Z"
                fill="#8CB99F"
              />
              <rect y="218" width="480" height="42" fill="#A5CEE3" />
            </svg>

            {/* Sunglasses Foreground with Dynamic Tint Fill */}
            <svg
              viewBox="0 0 340 130"
              className="relative z-10 w-[82%] max-w-[330px] h-auto drop-shadow-md"
              aria-label={`${activeTint.label} sunglass lens preview`}
            >
              {/* Left & Right Temples */}
              <line x1="16" y1="40" x2="36" y2="46" stroke="#163A63" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="324" y1="40" x2="304" y2="46" stroke="#163A63" strokeWidth="4.5" strokeLinecap="round" />
              {/* Bridge */}
              <path d="M148,46 Q170,40 192,46" fill="none" stroke="#163A63" strokeWidth="4.5" strokeLinecap="round" />

              {/* Left Lens */}
              <path
                d="M35,44 L152,44 Q150,104 94,104 Q40,104 35,44 Z"
                fill={activeTint.lensFill}
                fillOpacity={activeTint.lensOpacity}
                stroke="#163A63"
                strokeWidth="4.5"
                strokeLinejoin="round"
                className="transition-all duration-300"
              />
              {/* Right Lens */}
              <path
                d="M188,44 L305,44 Q300,104 246,104 Q190,104 188,44 Z"
                fill={activeTint.lensFill}
                fillOpacity={activeTint.lensOpacity}
                stroke="#163A63"
                strokeWidth="4.5"
                strokeLinejoin="round"
                className="transition-all duration-300"
              />
              {/* Subtle Lens Reflection Glint */}
              <path d="M52,54 L76,54 L60,86 L46,86 Z" fill="#FFFFFF" opacity="0.16" />
              <path d="M206,54 L230,54 L214,86 L200,86 Z" fill="#FFFFFF" opacity="0.16" />
            </svg>
          </div>

          {/* Tint Swatch Pills */}
          <div className="flex flex-wrap gap-2 mt-5">
            {TINTS.map((t) => {
              const active = t.key === tintKey;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTintKey(t.key)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#EEF5FC] text-[#163A63] ring-2 ring-[#163A63]'
                      : 'bg-[#F4F8FC] text-[#334155] hover:bg-[#E8F1FA]'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full shrink-0"
                    style={{ backgroundColor: t.swatch }}
                  />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-sm text-[#516378] leading-relaxed">
          <strong className="text-[#163A63]">{activeTint.label}:</strong> {activeTint.description}
        </p>
      </div>

      {/* Right Interactive Card: Find Frames for Your Face Shape */}
      <div className="bg-white rounded-[24px] border border-[#DCE8F4] p-5 sm:p-8 shadow-2xs flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-[#163A63]">Find frames for your face shape</h3>
          <p className="text-sm text-[#516378] mt-1">
            A starting point &mdash; our opticians will fine-tune the fit in person.
          </p>

          {/* Face Shape Selector Pills */}
          <div className="flex flex-wrap gap-2 mt-5">
            {FACE_SHAPES.map((f) => {
              const active = f.key === faceKey;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFaceKey(f.key)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#163A63] text-white shadow-xs'
                      : 'bg-white text-[#163A63] border border-[#D4E2F0] hover:bg-[#F4F9FD]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Silhouette Preview + 2 Recommended Frame Cards */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            {/* Dashed Face Silhouette Box */}
            <div className="sm:col-span-4 rounded-2xl bg-[#EBF4FC] flex flex-col items-center justify-center p-5 min-h-[155px]">
              <svg viewBox="0 0 110 130" className="w-24 h-28">
                <path
                  d={activeFace.facePath}
                  fill="#FFFFFF"
                  stroke="#3671A8"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                  className="transition-all duration-300"
                />
              </svg>
              <span className="text-xs font-bold text-[#1D5488] mt-1">{activeFace.label} face</span>
            </div>

            {/* 2 Frame Recommendations */}
            <div className="sm:col-span-8 flex flex-col gap-3 justify-center">
              {activeFace.recommendations.map((rec) => (
                <div
                  key={rec.name}
                  className="rounded-2xl bg-[#F6F9FC] border border-[#E6EEF6] p-4 flex items-center gap-4"
                >
                  <FrameSilhouette type={rec.frameType} />
                  <div>
                    <div className="font-bold text-[#163A63] text-[15px]">{rec.name}</div>
                    <p className="text-xs sm:text-[13px] text-[#516378] mt-0.5 leading-snug">
                      {rec.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#64748B]">
          Complimentary in-store styling &amp; precision measurements with our Mississauga opticians.
        </p>
      </div>
    </div>
  );
}
