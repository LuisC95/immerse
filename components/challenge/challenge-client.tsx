'use client'
import { useState, useEffect, useRef, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import type { Short } from '@/lib/supabase/types'
import { recordChallengeResult } from '@/lib/actions/progress'
import * as Icons from '@/components/icons'

const TIMER = 15
const LETTERS = ['A', 'B', 'C', 'D']

export function ChallengeClient({ short }: { short: Short }) {
  const router = useRouter()
  const [selected, setSelected]     = useState<number | null>(null)
  const [revealed, setRevealed]     = useState(false)
  const [timeLeft, setTimeLeft]     = useState(TIMER)
  const [timedOut, setTimedOut]     = useState(false)
  const [, startTransition]         = useTransition()
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const options   = (short.challenge_options ?? []) as string[]
  const correct   = short.challenge_correct ?? 0
  const isCorrect = selected === correct

  useEffect(() => {
    if (revealed) return
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current!)
          setTimedOut(true)
          setRevealed(true)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current!)
  }, [revealed])

  const handleSelect = (idx: number) => {
    if (revealed) return
    clearInterval(timerRef.current!)
    setSelected(idx)
    setRevealed(true)
  }

  const xpEarned = timedOut ? 0 : isCorrect ? (short.challenge_xp ?? 50) : Math.floor((short.challenge_xp ?? 50) * 0.2)

  const handleContinue = () => {
    startTransition(async () => {
      await recordChallengeResult(short.id, isCorrect && !timedOut, xpEarned)
      router.push(`/feed/${short.id}/feedback?correct=${isCorrect && !timedOut ? '1' : '0'}&xp=${xpEarned}&vocab=${encodeURIComponent(short.vocabulary ?? '')}&vocab_def=${encodeURIComponent(short.vocab_def ?? '')}&level=${short.level ?? 'B1'}&accent=${encodeURIComponent(short.accent ?? '')}&topic=${encodeURIComponent(short.topic ?? '')}`)
    })
  }

  const timerPct = (timeLeft / TIMER) * 100
  const timerColor = timerPct > 60 ? '#34D399' : timerPct > 30 ? '#FBBF24' : '#F87171'

  const getBtnClass = (idx: number) => {
    if (!revealed) return 'option-btn'
    if (idx === correct) return 'option-btn correct'
    if (idx === selected && !isCorrect) return 'option-btn wrong'
    return 'option-btn dimmed'
  }

  return (
    <div className="h-full flex flex-col overflow-hidden anim-fadeIn"
      style={{ background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)' }}>

      {/* Header */}
      <div className="pt-14 px-5 flex items-center gap-3 pb-2">
        <button onClick={() => router.back()}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.07)' }}>
          <Icons.ArrowLeft size={18} />
        </button>
        <div>
          <div className="text-white/45 text-[11px] font-bold tracking-wider uppercase">
            MICRO-RETO · {short.title.toUpperCase()}
          </div>
          <div className="text-white text-[16px] font-bold mt-0.5">¿Cuánto aprendiste?</div>
        </div>
      </div>

      {/* Timer */}
      <div className="mx-5 mt-2 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <div className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${timerPct}%`, background: timerColor }} />
      </div>
      <div className="text-right px-5 mt-1.5 mb-3">
        <span className="text-[12px] font-bold" style={{ color: timerColor, opacity: revealed ? 0.4 : 1 }}>
          {revealed ? '—' : `${timeLeft}s`}
        </span>
      </div>

      {/* Context */}
      <div className="mx-5 mb-4 p-3 rounded-2xl flex gap-2.5"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <span className="text-lg flex-shrink-0">{short.flag}</span>
        <div>
          <div className="text-white/45 text-[10px] font-bold tracking-wider mb-1">
            {short.speaker?.toUpperCase()} · {short.accent?.toUpperCase()}
          </div>
          <div className="text-white/75 text-[13px] leading-[1.5] italic">{short.quote}</div>
        </div>
      </div>

      {/* Question */}
      <div className="px-5 mb-4">
        <div className="text-white/45 text-[11px] font-bold tracking-wider mb-2">PREGUNTA</div>
        <h2 className="text-white text-[18px] font-bold leading-[1.4] tracking-tight">{short.challenge_question}</h2>
      </div>

      {/* Options */}
      <div className="px-5 flex flex-col gap-2.5 flex-1">
        {options.map((opt, i) => (
          <button key={i} className={getBtnClass(i)} onClick={() => handleSelect(i)} disabled={revealed}>
            <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-[12px] font-bold"
              style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}>
              {LETTERS[i]}
            </div>
            <span className="flex-1 leading-snug">{opt}</span>
            {revealed && i === correct && (
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#34D399' }}>
                <Icons.Check size={12} color="#fff" />
              </div>
            )}
            {revealed && i === selected && !isCorrect && (
              <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#F87171' }}>
                <Icons.X size={12} color="#fff" />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Explanation */}
      {revealed && (
        <div className="mx-5 mt-3 mb-5 p-3.5 rounded-2xl anim-slideUp"
          style={{
            background: isCorrect ? 'rgba(52,211,153,0.1)' : timedOut ? 'rgba(251,191,36,0.1)' : 'rgba(248,113,113,0.1)',
            border: `1px solid ${isCorrect ? 'rgba(52,211,153,0.3)' : timedOut ? 'rgba(251,191,36,0.3)' : 'rgba(248,113,113,0.3)'}`,
          }}>
          <div className="text-[13px] font-bold mb-1.5" style={{ color: isCorrect ? '#34D399' : timedOut ? '#FBBF24' : '#F87171' }}>
            {timedOut ? '⏱ ¡Se acabó el tiempo!' : isCorrect ? '✓ ¡Correcto!' : '✗ Casi…'}
          </div>
          <div className="text-white/60 text-[12px] leading-[1.5] mb-3">{short.challenge_explanation}</div>
          <button onClick={handleContinue}
            className="w-full py-3 rounded-full text-white font-bold text-sm transition-all"
            style={{ background: 'linear-gradient(135deg, #FF6F61, #FF8E6B)', boxShadow: '0 4px 18px rgba(255,111,97,0.35)' }}>
            Ver resultados &nbsp;+{xpEarned} XP
          </button>
        </div>
      )}
    </div>
  )
}
