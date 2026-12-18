import React from 'react';

interface LogoOPapocoProps {
  className?: string;
  darkBg?: boolean;
  showSlogan?: boolean;
}

export const LogoOPapoco: React.FC<LogoOPapocoProps> = ({
  className = 'h-16 w-auto',
  darkBg = false,
  showSlogan = true,
}) => {
  const inkColor = darkBg ? '#F3F4F6' : '#323232';
  const sloganMuted = darkBg ? '#D1D5DB' : '#3F3F46';
  const sloganRed = darkBg ? '#F87171' : '#C4161C';
  const oCutBorder = darkBg ? '#18181B' : '#FFFFFF';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 430 132"
      className={className}
      role="img"
      aria-label="O Papoco — Notícias sem nenhuma credibilidade"
    >
      <defs>
        <radialGradient id="papocoBombGrad" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#6B7280" />
          <stop offset="28%" stopColor="#262626" />
          <stop offset="75%" stopColor="#0F0F0F" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <linearGradient id="papocoCapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="50%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="papocoFuseGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#854D0E" />
          <stop offset="50%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Stylized "O" with the classic O Pipoco left red triangle wedge */}
      <g transform="translate(8, 22)">
        <path
          d="M 41 4 C 17 4, 3 21, 3 44 C 3 67, 17 84, 41 84 C 65 84, 79 67, 79 44 C 79 21, 65 4, 41 4 Z M 41 25 C 51 25, 55 33, 55 44 C 55 55, 51 63, 41 63 C 31 63, 27 55, 27 44 C 27 33, 31 25, 41 25 Z"
          fill={inkColor}
        />
        {/* White/bg border behind triangle */}
        <polygon points="1,31 31,44 1,57" fill={oCutBorder} />
        {/* Signature Crimson Triangle */}
        <polygon points="2,34 26,44 2,54" fill="#C4161C" />
      </g>

      {/* "pap" in heavy slab */}
      <text
        x="95"
        y="99"
        fontFamily="'Roboto Slab', Georgia, serif"
        fontWeight="900"
        fontSize="74"
        letterSpacing="-3"
        fill={inkColor}
      >
        pap
      </text>

      {/* The Bomb replacing the first 'o' in papoco */}
      <g>
        {/* Subtle drop shadow under bomb */}
        <ellipse cx="261" cy="103" rx="22" ry="4.5" fill="#000000" opacity="0.16" />

        {/* Silver Fuse Cap */}
        <g transform="translate(263, 43) rotate(18)">
          <rect
            x="0"
            y="0"
            width="16"
            height="10"
            rx="3"
            fill="url(#papocoCapGrad)"
            stroke="#475569"
            strokeWidth="1.2"
          />
          <line x1="4" y1="1.5" x2="4" y2="8.5" stroke="#94A3B8" strokeWidth="1" />
          <line x1="8" y1="1.5" x2="8" y2="8.5" stroke="#94A3B8" strokeWidth="1" />
          <line x1="12" y1="1.5" x2="12" y2="8.5" stroke="#94A3B8" strokeWidth="1" />
        </g>

        {/* Curved Fuse */}
        <path
          d="M 272 44 C 275 26, 286 24, 294 27 C 299 29, 301 23, 299 18"
          fill="none"
          stroke="url(#papocoFuseGrad)"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Bomb Body */}
        <circle cx="261" cy="77" r="27" fill="url(#papocoBombGrad)" />
        {/* Glossy Reflection */}
        <ellipse
          cx="251"
          cy="66"
          rx="8"
          ry="4.5"
          transform="rotate(-32 251 66)"
          fill="#FFFFFF"
          opacity="0.32"
        />

        {/* Spark Starburst */}
        <g className="spark-animate">
          <polygon
            points="299,3 302,12 311,9 305,17 314,22 304,23 306,32 299,25 292,31 294,22 285,20 293,15 289,7 297,11"
            fill="#EF4444"
            stroke="#F97316"
            strokeWidth="0.8"
          />
          <polygon
            points="299,8 301,14 307,13 302,18 307,22 300,21 299,27 296,21 290,22 294,17 291,12 297,14"
            fill="#FACC15"
          />
          <circle cx="299" cy="18" r="2.8" fill="#FEF9C3" />
        </g>
      </g>

      {/* "co" in heavy slab */}
      <text
        x="291"
        y="99"
        fontFamily="'Roboto Slab', Georgia, serif"
        fontWeight="900"
        fontSize="74"
        letterSpacing="-3"
        fill={inkColor}
      >
        co
      </text>

      {/* Slogan right-aligned under papoco */}
      {showSlogan && (
        <text
          x="375"
          y="124"
          textAnchor="end"
          fontFamily="'Inter', sans-serif"
          fontSize="10.5"
          letterSpacing="0.45"
        >
          <tspan fill={sloganMuted} fontWeight="700">
            NOTÍCIAS SEM NENHUMA{' '}
          </tspan>
          <tspan fill={sloganRed} fontWeight="900">
            CREDIBILIDADE
          </tspan>
        </text>
      )}
    </svg>
  );
};
