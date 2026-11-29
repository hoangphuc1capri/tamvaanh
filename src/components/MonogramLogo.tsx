import React from 'react';

interface MonogramLogoProps {
  variant?: 'crimson' | 'gold' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showDate?: boolean;
  className?: string;
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({
  variant = 'crimson',
  size = 'md',
  showDate = false,
  className = '',
}) => {
  const colors = {
    crimson: {
      primary: '#7B111E',
      accent: '#A98A6C',
      ring: '#C8A97E',
      bg: 'rgba(255, 255, 255, 0.7)',
    },
    gold: {
      primary: '#E5D1B0',
      accent: '#C8A97E',
      ring: '#C8A97E',
      bg: 'rgba(27, 9, 13, 0.45)',
    },
    light: {
      primary: '#FAF6F2',
      accent: '#F5B7B7',
      ring: '#E5D1B0',
      bg: 'rgba(255, 255, 255, 0.08)',
    },
  }[variant];

  const dimensions = {
    sm: 'w-9 h-9',
    md: 'w-20 h-20 sm:w-24 sm:h-24',
    lg: 'w-28 h-28 sm:w-32 sm:h-32',
  }[size];

  if (size === 'sm') {
    return (
      <svg
        viewBox="0 0 64 64"
        className={`${dimensions} shrink-0 select-none ${className}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="T & A Monogram"
      >
        <circle cx="32" cy="32" r="29" stroke={colors.ring} strokeWidth="1.2" strokeOpacity="0.7" />
        <circle cx="32" cy="32" r="25" stroke={colors.primary} strokeWidth="0.75" strokeOpacity="0.35" />
        <text
          x="19"
          y="40"
          textAnchor="middle"
          fill={colors.primary}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="24"
          fontWeight="600"
        >
          T
        </text>
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill={colors.accent}
          fontFamily="'Pinyon Script', 'Cormorant Garamond', cursive"
          fontSize="16"
          fontStyle="italic"
        >
          &amp;
        </text>
        <text
          x="45"
          y="40"
          textAnchor="middle"
          fill={colors.primary}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="24"
          fontWeight="600"
        >
          A
        </text>
      </svg>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 140 140"
        className={dimensions}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Minh Tâm & Vân Anh Monogram"
      >
        {/* Soft Crest Backdrop */}
        <circle cx="70" cy="70" r="64" fill={colors.bg} />

        {/* Outer & Inner Ornamental Rings */}
        <circle cx="70" cy="70" r="62" stroke={colors.ring} strokeWidth="1.2" strokeOpacity="0.85" />
        <circle
          cx="70"
          cy="70"
          r="56"
          stroke={colors.primary}
          strokeWidth="0.75"
          strokeDasharray="2 3"
          strokeOpacity="0.45"
        />

        {/* Top & Bottom Diamond Accents */}
        <path d="M70 4L73 8L70 12L67 8Z" fill={colors.accent} />
        <path d="M70 128L73 132L70 136L67 132Z" fill={colors.accent} />

        {/* Subtle Botanical Leaves Left & Right */}
        <path
          d="M14 70C14 57 19 46 26 39M14 70C14 83 19 94 26 101"
          stroke={colors.accent}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        <path
          d="M126 70C126 57 121 46 114 39M126 70C126 83 121 94 114 101"
          stroke={colors.accent}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />

        {/* Balanced Editorial T & A */}
        <text
          x="44"
          y="84"
          textAnchor="middle"
          fill={colors.primary}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="44"
          fontWeight="600"
          letterSpacing="1"
        >
          T
        </text>

        {/* Delicate Central Ampersand */}
        <text
          x="70"
          y="80"
          textAnchor="middle"
          fill={colors.accent}
          fontFamily="'Pinyon Script', 'Cormorant Garamond', cursive"
          fontSize="28"
        >
          &amp;
        </text>

        <text
          x="96"
          y="84"
          textAnchor="middle"
          fill={colors.primary}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="44"
          fontWeight="600"
          letterSpacing="1"
        >
          A
        </text>

        {/* Fine Horizontal Rule */}
        <line
          x1="44"
          y1="96"
          x2="96"
          y2="96"
          stroke={colors.ring}
          strokeWidth="0.8"
          strokeOpacity="0.7"
        />

        {showDate && (
          <text
            x="70"
            y="109"
            textAnchor="middle"
            fill={colors.primary}
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="2.5"
            opacity="0.85"
          >
            17·12·26
          </text>
        )}
      </svg>
    </div>
  );
};
