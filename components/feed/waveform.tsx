'use client'
import { useState } from 'react'

const HEIGHTS = [0.3, 0.6, 1, 0.7, 0.45, 0.85, 0.55, 0.35, 0.9, 0.65, 0.4, 0.75]

export function Waveform({ active }: { active: boolean }) {
  const [playing, setPlaying] = useState(active)

  return (
    <button
      onClick={() => setPlaying(p => !p)}
      className="flex items-end gap-[3px] h-7 rounded-full px-3 py-1.5 transition-all"
      style={{ background: 'rgba(0,0,0,0.25)' }}
    >
      {HEIGHTS.map((h, i) => (
        <div
          key={i}
          className={playing ? 'wave-bar' : ''}
          style={{
            width: 3, borderRadius: 2,
            background: playing ? '#FF6F61' : 'rgba(255,255,255,0.25)',
            height: playing ? 28 * h : 28 * 0.28,
            transformOrigin: 'bottom',
            '--d': `${0.6 + h * 0.4}s`,
            '--delay': `${i * 0.07}s`,
            transition: 'height 0.3s ease',
          } as React.CSSProperties}
        />
      ))}
      <span className="text-[10px] font-semibold tracking-wider text-white/55 ml-2">
        {playing ? 'PLAYING' : 'PAUSED'}
      </span>
    </button>
  )
}
