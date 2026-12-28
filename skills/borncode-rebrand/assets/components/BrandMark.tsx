'use client'

import { useId } from 'react'

// A1 / BornCode — https://borncode.app/DESIGN.md
const LAYERS = [
  { id: 1, start: '#97C4EA', end: '#62A5DF', edge: '#F5F8FC', lo: 4.55, hi: 9.15, points: '7.9,1.2 11.2,7.1 5.25,5.9' },
  { id: 2, start: '#8BB0DF', end: '#4F87CE', edge: '#D9E2EE', lo: 5.75, hi: 11.7, points: '4.8,6.7 11.85,8.05 13.1,10.3 3.15,9.55' },
  { id: 3, start: '#7788C2', end: '#314BA3', edge: '#A9C7EC', lo: 6.5, hi: 14.75, points: '2.55,10.45 13.65,11.3 15.4,14.1 0.55,14.1' },
]

// Stack order for the loader: the base lands first, the apex last.
const BUILD_ORDER = [3, 2, 1]

interface BrandMarkProps {
  className?: string
  /** Drop each layer in one after another (used by the loading screen). */
  animated?: boolean
  title?: string
}

export default function BrandMark({ className = '', animated = false, title = 'BornCode' }: BrandMarkProps) {
  // Per-instance gradient ids: a hidden copy (e.g. the desktop sidebar on mobile) would otherwise own the shared ids and grey out every other mark
  const uid = 'bc' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        {LAYERS.map((layer) => (
          <linearGradient key={layer.id} id={`${uid}-layer-${layer.id}`} gradientUnits="userSpaceOnUse"
            x1={layer.lo} y1={layer.lo} x2={layer.hi} y2={layer.hi}>
            <stop offset="0" stopColor={layer.start} />
            <stop offset="1" stopColor={layer.end} />
          </linearGradient>
        ))}
      </defs>

      {LAYERS.map((layer) => (
        <g
          key={layer.id}
          className={animated ? 'brand-layer' : undefined}
          style={animated ? { animationDelay: `${BUILD_ORDER.indexOf(layer.id) * 120}ms, ${1400 + BUILD_ORDER.indexOf(layer.id) * 160}ms` } : undefined}
        >
          <polygon
            points={layer.points}
            fill={`url(#${uid}-layer-${layer.id})`}
            stroke={layer.edge}
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  )
}
