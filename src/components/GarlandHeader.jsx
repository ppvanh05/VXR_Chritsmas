import React from 'react';

export default function GarlandHeader() {
  return (
    <div className="garland-header" aria-hidden="true">
      <svg
        viewBox="0 0 1200 135"
        preserveAspectRatio="xMidYMin meet"
        className="garland-svg"
      >
        {/* Scalloped twine garland */}
        <path
          d="M -20 12 Q 160 66 320 20 Q 480 68 600 18 Q 720 68 880 20 Q 1040 66 1220 12"
          fill="none"
          stroke="#7D5B3C"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Mini Pine Tree Left */}
        <g transform="translate(110, 42)">
          <line x1="0" y1="-10" x2="0" y2="4" stroke="#A77C55" strokeWidth="1.8" />
          <circle cx="0" cy="4" r="3" fill="#C9A46A" />
          <path d="M 0 6 L -18 28 L -9 28 L -22 44 L -11 44 L -26 60 L 26 60 L 11 44 L 22 44 L 9 28 L 18 28 Z" fill="#40563D" stroke="#2F422D" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="-4" y="60" width="8" height="9" rx="1.5" fill="#7D5B3C" />
          <circle cx="-6" cy="34" r="2.6" fill="#C9A46A" />
          <circle cx="7" cy="46" r="2.6" fill="#8E302E" />
          <circle cx="-9" cy="52" r="2.3" fill="#E5C98E" />
        </g>

        {/* Burgundy Bow Left-Center */}
        <g transform="translate(275, 29)">
          <path d="M 0 0 C -18 -14, -30 -4, -18 10 C -10 14, -2 6, 0 2 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.4" />
          <path d="M 0 0 C 18 -14, 30 -4, 18 10 C 10 14, 2 6, 0 2 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.4" />
          <path d="M -3 3 Q -12 22 -18 35 L -10 31 L -6 37 L 0 6 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
          <path d="M 3 3 Q 12 22 18 35 L 10 31 L 6 37 L 0 6 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
          <circle cx="0" cy="2" r="5" fill="#A13B38" stroke="#6D2220" strokeWidth="1.3" />
        </g>

        {/* Candy Cane Center-Left */}
        <g transform="translate(448, 36) rotate(10)">
          <path
            d="M 10 14 C 10 -4, -10 -4, -10 14 L -10 48"
            fill="none"
            stroke="#FBF5E8"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 10 14 C 10 -4, -10 -4, -10 14 L -10 48"
            fill="none"
            stroke="#8E302E"
            strokeWidth="10"
            strokeDasharray="6 7"
            strokeLinecap="butt"
          />
          <path
            d="M 10 14 C 10 -4, -10 -4, -10 14 L -10 48"
            fill="none"
            stroke="#7D5B3C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>

        {/* Red Bauble Center-Right */}
        <g transform="translate(725, 42)">
          <line x1="0" y1="-8" x2="0" y2="3" stroke="#A77C55" strokeWidth="1.8" />
          <rect x="-5" y="2" width="10" height="6" rx="1.5" fill="#C9A46A" stroke="#7D5B3C" strokeWidth="1" />
          <circle cx="0" cy="24" r="17" fill="#8E302E" stroke="#6D2220" strokeWidth="1.5" />
          <path d="M -16 24 Q 0 29 16 24" fill="none" stroke="#E5C98E" strokeWidth="2.2" />
          <circle cx="-5" cy="18" r="2.2" fill="#FBF5E8" opacity="0.6" />
          <circle cx="6" cy="31" r="1.8" fill="#E5C98E" />
        </g>

        {/* Gold Star Right */}
        <g transform="translate(865, 32)">
          <line x1="0" y1="-11" x2="0" y2="2" stroke="#A77C55" strokeWidth="1.8" />
          <polygon
            points="0,2 6,15 20,17 10,27 12,41 0,34 -12,41 -10,27 -20,17 -6,15"
            fill="#C9A46A"
            stroke="#8B683B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points="0,8 4,16 12,18 6,24 7,32 0,28 -7,32 -6,24 -12,18 -4,16"
            fill="#E5C98E"
            opacity="0.55"
          />
        </g>

        {/* Burgundy Bow Far Right */}
        <g transform="translate(970, 38)">
          <path d="M 0 0 C -17 -12, -28 -3, -17 9 C -9 13, -2 6, 0 2 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.4" />
          <path d="M 0 0 C 17 -12, 28 -3, 17 9 C 9 13, 2 6, 0 2 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.4" />
          <path d="M -3 3 Q -10 18 -15 30 L -8 27 L -5 32 L 0 6 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
          <path d="M 3 3 Q 10 18 15 30 L 8 27 L 5 32 L 0 6 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
          <circle cx="0" cy="2" r="4.5" fill="#A13B38" stroke="#6D2220" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}
