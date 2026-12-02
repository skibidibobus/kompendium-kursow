import { useId } from 'react';

export function RubikBrandLogo({ size = 34 }) {
  const uid = useId().replace(/:/g, '');
  const rkBgId = `rkBg-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <defs>
        <linearGradient id={rkBgId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#141923" />
          <stop offset="100%" stopColor="#0b0e14" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill={`url(#${rkBgId})`}
        stroke="#38bdf8"
        strokeOpacity="0.45"
        strokeWidth="2.5"
      />
      {/* Isometric 2x2/3x3 stylized speedcube emblem */}
      <polygon points="32,12 50,22 32,32 14,22" fill="#1e2430" stroke="#0b0e14" strokeWidth="1.5" />
      <polygon points="14,22 32,32 32,52 14,42" fill="#151a24" stroke="#0b0e14" strokeWidth="1.5" />
      <polygon points="32,32 50,22 50,42 32,52" fill="#10141c" stroke="#0b0e14" strokeWidth="1.5" />

      {/* Top (U) - Yellow & Blue accent */}
      <polygon points="32,14.5 39.5,18.7 32,22.8 24.5,18.7" fill="#facc15" />
      <polygon points="41.5,19.8 47.5,23.1 40,27.2 34,23.9" fill="#facc15" />
      <polygon points="22.5,19.8 30,23.9 22.5,28 16.5,24.6" fill="#2563eb" />
      <polygon points="32,25 38,28.3 32,31.5 26,28.3" fill="#facc15" />

      {/* Left (F) - Green */}
      <polygon points="16.2,25 22.8,28.7 22.8,36.2 16.2,32.5" fill="#22c55e" />
      <polygon points="24.2,29.5 30.2,32.8 30.2,40.3 24.2,37" fill="#22c55e" />
      <polygon points="16.2,34.2 22.8,37.9 22.8,45.2 16.2,41.5" fill="#ef4444" />
      <polygon points="24.2,38.7 30.2,42 30.2,49.3 24.2,46" fill="#22c55e" />

      {/* Right (R) - Orange & White */}
      <polygon points="33.8,32.8 39.8,29.5 39.8,37 33.8,40.3" fill="#f97316" />
      <polygon points="41.2,28.7 47.8,25 47.8,32.5 41.2,36.2" fill="#f97316" />
      <polygon points="33.8,42 39.8,38.7 39.8,46 33.8,49.3" fill="#f8fafc" />
      <polygon points="41.2,37.9 47.8,34.2 47.8,41.5 41.2,45.2" fill="#f97316" />
    </svg>
  );
}
