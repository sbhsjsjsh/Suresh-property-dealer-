'use client';

import { BOUNDARY_SEGMENTS, BoundarySegment } from '@/lib/property-data';

interface ParcelBlueprintSvgProps {
  activeSegmentId: string | null;
  onSelectSegment: (segment: BoundarySegment) => void;
  compact?: boolean;
}

export default function ParcelBlueprintSvg({
  activeSegmentId,
  onSelectSegment,
  compact = false,
}: ParcelBlueprintSvgProps) {
  return (
    <svg
      viewBox="0 0 560 510"
      role="img"
      aria-label="Interactive cadastral survey diagram of the 35.507 Kanal Sidhra Jammu parcel with dual 50 ft wide roads and Jammu–Srinagar National Highway"
      className="h-auto w-full select-none"
    >
      <defs>
        <pattern
          id="survey-grid"
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 28 0 L 0 0 0 28"
            fill="none"
            stroke="rgba(148, 163, 184, 0.14)"
            strokeWidth="0.75"
          />
        </pattern>
        <linearGradient id="parcel-fill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4A64A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#B48327" stopOpacity="0.11" />
        </linearGradient>
      </defs>

      {/* Architectural Dark Blueprint Canvas */}
      <rect width="560" height="510" rx="10" fill="#0B1320" />
      <rect width="560" height="510" rx="10" fill="url(#survey-grid)" />

      {/* Compass Rose (Top-Left) */}
      <g transform="translate(46, 46)" aria-hidden="true">
        <circle
          cx="0"
          cy="0"
          r="20"
          fill="rgba(15, 25, 38, 0.9)"
          stroke="rgba(212, 166, 74, 0.45)"
          strokeWidth="1"
        />
        <polygon points="0,-14 3.5,-3 0,-5 -3.5,-3" fill="#D4A64A" />
        <polygon points="0,14 3.5,3 0,5 -3.5,3" fill="rgba(148, 163, 184, 0.45)" />
        <line
          x1="-12"
          y1="0"
          x2="12"
          y2="0"
          stroke="rgba(148, 163, 184, 0.35)"
          strokeWidth="0.75"
        />
        <text
          x="0"
          y="-24"
          textAnchor="middle"
          fill="#D4A64A"
          fontSize="10"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontWeight="500"
        >
          N
        </text>
      </g>

      {/* 50 FT Wide Back Road (North / Top-Right Corridor) */}
      <path
        d="M 88 22 C 165 44, 290 74, 386 106 C 455 129, 505 152, 548 184"
        fill="none"
        stroke="#1E293B"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M 88 22 C 165 44, 290 74, 386 106 C 455 129, 505 152, 548 184"
        fill="none"
        stroke="rgba(226, 232, 240, 0.25)"
        strokeWidth="1"
        strokeDasharray="6 6"
      />
      <text
        x="342"
        y="76"
        textAnchor="middle"
        fill="#CBD5E1"
        fontSize="10"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        letterSpacing="0.08em"
        transform="rotate(17 342 76)"
      >
        50 FT WIDE ROAD (BACK SIDE)
      </text>

      {/* 50 FT Wide Side Approach Road (West curving into Highway) */}
      <path
        d="M 106 28 C 70 112, 62 192, 102 282 C 138 358, 224 370, 236 426"
        fill="none"
        stroke="#1E293B"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M 106 28 C 70 112, 62 192, 102 282 C 138 358, 224 370, 236 426"
        fill="none"
        stroke="rgba(226, 232, 240, 0.25)"
        strokeWidth="1"
        strokeDasharray="6 6"
      />
      <text
        x="54"
        y="224"
        textAnchor="middle"
        fill="#CBD5E1"
        fontSize="9.5"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        letterSpacing="0.08em"
        transform="rotate(75 54 224)"
      >
        50 FT WIDE ROAD
      </text>

      {/* Jammu - Srinagar National Highway / Expressway (Bottom) */}
      <g transform="translate(0, 424)">
        <path
          d="M -10 -12 L 570 68"
          stroke="#273549"
          strokeWidth="36"
          fill="none"
        />
        <path
          d="M -10 -28 L 570 52"
          stroke="rgba(212, 166, 74, 0.35)"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M -10 4 L 570 84"
          stroke="rgba(212, 166, 74, 0.35)"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M -10 -12 L 570 68"
          stroke="rgba(248, 250, 252, 0.38)"
          strokeWidth="1.2"
          strokeDasharray="10 8"
          fill="none"
        />
        <text
          x="275"
          y="31"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="10.5"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontWeight="500"
          letterSpacing="0.1em"
          transform="rotate(7.8 275 31)"
        >
          JAMMU – SRINAGAR NATIONAL HIGHWAY / EXPRESSWAY
        </text>
      </g>

      {/* Main 35.507 Kanal Parcel Polygon Fill */}
      <polygon
        points="118,58 242,112 334,170 382,210 432,416 280,372 264,300 194,316 144,248 102,112"
        fill="url(#parcel-fill)"
        stroke="rgba(212, 166, 74, 0.45)"
        strokeWidth="1.25"
      />

      {/* Closing Unlabeled Step Edges (connecting W1->NW and SW->S2) */}
      <line
        x1="102"
        y1="112"
        x2="118"
        y2="58"
        stroke="rgba(212, 166, 74, 0.55)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <line
        x1="194"
        y1="316"
        x2="264"
        y2="300"
        stroke="rgba(212, 166, 74, 0.55)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />

      {/* Center Parcel Designation */}
      <g pointerEvents="none">
        <circle cx="258" cy="212" r="5" fill="#D4A64A" />
        <circle
          cx="258"
          cy="212"
          r="11"
          fill="none"
          stroke="rgba(212, 166, 74, 0.45)"
          strokeWidth="1"
        />
        <text
          x="258"
          y="240"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={compact ? '15' : '17'}
          fontFamily="var(--font-playfair), Georgia, serif"
          fontWeight="600"
        >
          35.507 Kanal
        </text>
        <text
          x="258"
          y="258"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10"
          fontFamily="var(--font-ibm-plex-mono), monospace"
        >
          PERIMETER 1,975.72 FT
        </text>
      </g>

      {/* Interactive Surveyed Boundary Segments */}
      {BOUNDARY_SEGMENTS.map((segment) => {
        const isActive = activeSegmentId === segment.id;
        return (
          <g
            key={segment.id}
            role="button"
            tabIndex={0}
            aria-label={`${segment.orientation}: ${segment.lengthFt}, ${segment.adjacency}`}
            onClick={() => onSelectSegment(segment)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectSegment(segment);
              }
            }}
            className="cursor-pointer outline-none group"
          >
            {/* Invisible generous hit area for touch/mouse accessibility */}
            <line
              x1={segment.x1}
              y1={segment.y1}
              x2={segment.x2}
              y2={segment.y2}
              stroke="transparent"
              strokeWidth="22"
            />
            {/* Visible edge stroke */}
            <line
              x1={segment.x1}
              y1={segment.y1}
              x2={segment.x2}
              y2={segment.y2}
              stroke={isActive ? '#F5C45E' : '#D4A64A'}
              strokeWidth={isActive ? '4' : '2.25'}
              strokeLinecap="round"
            />
            {/* Vertex endpoints */}
            <circle
              cx={segment.x1}
              cy={segment.y1}
              r={isActive ? '4.5' : '3'}
              fill={isActive ? '#F5C45E' : '#0B1320'}
              stroke="#D4A64A"
              strokeWidth="1.5"
            />
            <circle
              cx={segment.x2}
              cy={segment.y2}
              r={isActive ? '4.5' : '3'}
              fill={isActive ? '#F5C45E' : '#0B1320'}
              stroke="#D4A64A"
              strokeWidth="1.5"
            />

            {/* Dimension callout label */}
            <g transform={`translate(${segment.labelX}, ${segment.labelY})`}>
              <rect
                x="-34"
                y="-11"
                width="68"
                height="22"
                rx="4"
                fill={isActive ? '#D4A64A' : '#132033'}
                stroke={isActive ? '#F5C45E' : 'rgba(212, 166, 74, 0.55)'}
                strokeWidth="1"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill={isActive ? '#0B1320' : '#F8FAFC'}
                fontSize="10.5"
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontWeight="500"
              >
                {segment.lengthFt.replace(' ft', '')}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
