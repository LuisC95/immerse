'use client'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { toggleLike, toggleSave } from '@/lib/actions/progress'
import type { Short, Interaction } from '@/lib/supabase/types'
import { Waveform } from './waveform'
import * as Icons from '@/components/icons'

interface Props {
  short: Short
  interaction: Interaction | null
  isActive: boolean
}

export function ShortCard({ short, interaction, isActive }: Props) {
  const router = useRouter()
  const [liked, setLiked] = useState(interaction?.liked ?? false)
  const [saved, setSaved] = useState(interaction?.saved ?? false)
  const [, startTransition] = useTransition()

  const handleLike = () => {
    const next = !liked
    setLiked(next)
    startTransition(() => toggleLike(short.id, next))
  }

  const handleSave = () => {
    const next = !saved
    setSaved(next)
    startTransition(() => toggleSave(short.id, next))
  }

  const handleChallenge = () => router.push(`/feed/${short.id}/challenge`)

  const tc = short.topic_color ?? '#FF6F61'

  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${short.gradient_from ?? '#1a1416'} 0%, ${short.gradient_to ?? '#0a0809'} 100%)` }}
    >
      {/* Decorative blobs */}
      <div className="absolute w-56 h-56 rounded-full -top-16 -right-20 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${tc}18 0%, transparent 70%)` }} />
      <div className="absolute w-44 h-44 rounded-full bottom-32 -left-16 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,111,97,0.1) 0%, transparent 70%)' }} />

      {/* Top bar: speaker + level */}
      <div className="absolute top-14 left-0 right-0 px-5 flex items-center justify-between z-10">
        <div className="flex items-center gap-2.5 rounded-full px-3 py-1.5"
          style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(12px)' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-base flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #FF6F61, #FFB08A)' }}>
            {short.flag}
          </div>
          <div>
            <div className="text-white font-bold text-[13px] leading-none">{short.speaker}</div>
            <div className="text-white/55 text-[11px] mt-0.5">{short.accent} English</div>
          </div>
        </div>
        <span className={`level-badge level-${short.level ?? 'B1'}`}>{short.level}</span>
      </div>

      {/* Center content */}
      <div className="flex-1 flex flex-col items-center justify-center px-7">
        {/* Topic pill */}
        <div className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 mb-5"
          style={{ background: `${tc}18`, border: `1px solid ${tc}40` }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: tc }} />
          <span className="text-[11px] font-bold tracking-wider uppercase" style={{ color: tc }}>
            {short.topic}
          </span>
        </div>

        {/* Quote */}
        <p className="text-white text-xl font-semibold leading-[1.55] text-center italic mb-5">
          {short.quote}
        </p>

        {/* Waveform */}
        <Waveform active={isActive} />

        {/* Vocab highlight */}
        {short.vocabulary && (
          <div className="mt-6 w-full max-w-[280px] rounded-2xl p-3.5"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm">📖</span>
              <span className="text-coral font-bold text-[15px] italic">"{short.vocabulary}"</span>
            </div>
            <div className="text-white/65 text-[13px]">{short.vocab_def}</div>
            <div className="text-white/40 text-[12px] mt-1 italic">{short.vocab_example}</div>
          </div>
        )}
      </div>

      {/* Right sidebar actions */}
      <div className="absolute right-3.5 bottom-36 flex flex-col items-center gap-5">
        <button onClick={handleLike}
          className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
          style={{
            background: liked ? 'rgba(255,111,97,0.2)' : 'rgba(0,0,0,0.35)',
            backdropFilter: 'blur(12px)',
            transform: liked ? 'scale(1.1)' : 'scale(1)',
          }}>
          <Icons.Heart size={22} color={liked ? '#FF6F61' : '#fff'} filled={liked} />
        </button>
        <button onClick={handleSave}
          className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
          style={{ background: saved ? 'rgba(255,176,138,0.2)' : 'rgba(0,0,0,0.35)', backdropFilter: 'blur(12px)' }}>
          <Icons.Bookmark size={22} color={saved ? '#FFB08A' : '#fff'} filled={saved} />
        </button>
      </div>

      {/* Bottom CTA */}
      <div className="absolute bottom-12 left-5 right-5">
        <button onClick={handleChallenge}
          className="w-full py-3.5 rounded-full text-white font-bold text-[15px] flex items-center justify-center gap-2 transition-all"
          style={{ background: 'linear-gradient(135deg, #FF6F61, #FF8E6B)', boxShadow: '0 6px 24px rgba(255,111,97,0.38)' }}>
          <Icons.Target size={18} />
          ¡Acepto el reto!
        </button>
      </div>
    </div>
  )
}
