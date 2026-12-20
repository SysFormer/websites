import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

const base = (size: number, className: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true,
});

export const CheckIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg {...base(size, className)} strokeWidth={2}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...base(size, className)} strokeWidth={2}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...base(size, className)} strokeWidth={2}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const ArrowUpRightIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...base(size, className)} strokeWidth={2}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/** Board / decision makers: a bar chart trending up */
export const BoardIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg {...base(size, className)}>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </svg>
);

/** Technical leaders: code brackets */
export const CodeIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg {...base(size, className)}>
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
  </svg>
);

/** Mid-size companies: a building */
export const BuildingIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg {...base(size, className)}>
    <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 10h4a1 1 0 0 1 1 1v10M2 21h20M8 8h3M8 12h3M8 16h3" />
  </svg>
);

export const SunIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...base(size, className)}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);
