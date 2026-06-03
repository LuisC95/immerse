'use client'
import { useState } from 'react'
import type { Short, Interaction } from '@/lib/supabase/types'
import { ShortCard } from './short-card'

interface Props {
  shorts: Short[]
  interactions: Interaction[]
}

export function FeedClient({ shorts, interactions }: Props) {
  const [index, setIndex] = useState(0)
  const [transitioning, setTransitioning] = useState(false)

  const interactionMap = Object.fromEntries(interactions.map(i => [i.short_id, i]))
  const short = shorts[index]

  const goNext = () => {
    if (transitioning || index >= shorts.length - 1) return
    setTransitioning(true)
    setTimeout(() => {
      setIndex(i => i + 1)
      setTransitioning(false)
    }, 180)
  }

  const goPrev = () => {
    if (transitioning || index === 0) return
    setTransitioning(true)
    setTimeout(() => {
      setIndex(i => i - 1)
      setTransitioning(false)
    }, 180)
  }

  if (!short) return null

  return (
    <div className="h-full relative overflow-hidden bg-bg-deep">
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 z-20" style={{ background: 'rgba(255,255,255,0.1)' }}>
        <div className="h-full transition-all duration-300" style={{
          width: `${((index + 1) / shorts.length) * 100}%`,
          background: 'linear-gradient(90deg, #FF6F61, #FFB08A)',
        }} />
      </div>

      {/* Index dots */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 flex gap-1 z-20">
        {shorts.map((_, i) => (
          <div key={i} className="h-1 rounded-full transition-all duration-300"
            style={{ width: i === index ? 16 : 6, background: i === index ? '#FF6F61' : 'rgba(255,255,255,0.25)' }} />
        ))}
      </div>

      {/* Card */}
      <div
        className="absolute inset-0 transition-all duration-200"
        style={{ opacity: transitioning ? 0 : 1, transform: transitioning ? 'scale(0.97)' : 'none' }}
      >
        <ShortCard short={short} interaction={interactionMap[short.id] ?? null} isActive={!transitioning} />
      </div>

      {/* Nav arrows */}
      {index > 0 && (
        <button onClick={goPrev}
          className="absolute top-1/2 left-3 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10"
          style={{ background: 'rgba(0,0,0,0.3)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
      )}
      {index < shorts.length - 1 && (
        <button onClick={goNext}
          className="absolute bottom-16 right-5 px-4 py-2 rounded-full text-white/60 text-sm font-medium z-10"
          style={{ background: 'rgba(0,0,0,0.3)' }}>
          Siguiente →
        </button>
      )}
    </div>
  )
}
