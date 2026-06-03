'use client'
import { useRouter } from 'next/navigation'
import * as Icons from '@/components/icons'

interface Props {
  correct: boolean
  xpEarned: number
  vocab: string
  vocabDef: string
  level: string
  accent: string
  topic: string
  streak: number
}

export function FeedbackClient({ correct, xpEarned, vocab, vocabDef, level, accent, topic, streak }: Props) {
  const router = useRouter()
  const stars = correct ? 3 : 1

  return (
    <div className="h-full overflow-y-auto anim-fadeIn"
      style={{ background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)' }}>

      {/* Glow */}
      <div className="absolute w-72 h-72 rounded-full top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ background: correct ? 'radial-gradient(circle, rgba(52,211,153,0.18) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(255,176,138,0.18) 0%, transparent 70%)' }} />

      <div className="flex flex-col items-center px-6 pt-16 pb-10">
        {/* Icon */}
        <div className="w-24 h-24 rounded-[28px] flex items-center justify-center text-5xl mb-5 anim-bounceIn"
          style={{
            background: correct ? 'rgba(52,211,153,0.15)' : 'rgba(255,176,138,0.15)',
            border: `2px solid ${correct ? 'rgba(52,211,153,0.4)' : 'rgba(255,176,138,0.4)'}`,
          }}>
          {correct ? '🎯' : '📚'}
        </div>

        {/* Heading */}
        <h1 className="text-[30px] font-black tracking-tight mb-3 anim-slideDown"
          style={{ color: correct ? '#34D399' : '#FFB08A' }}>
          {correct ? '¡Genial! 🔥' : 'Sigue practicando 💪'}
        </h1>

        {/* Stars */}
        <div className="flex gap-2 mb-4">
          {[0, 1, 2].map(i => (
            <div key={i} style={{ animation: i < stars ? `starSpin 0.5s ${i * 0.15}s cubic-bezier(0.34,1.56,0.64,1) both` : 'none' }}>
              <Icons.Star size={36} filled={i < stars} />
            </div>
          ))}
        </div>

        {/* XP */}
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-4"
          style={{ background: 'rgba(255,111,97,0.15)', border: '1px solid rgba(255,111,97,0.35)', animation: 'xpPop 0.6s 0.4s cubic-bezier(0.34,1.56,0.64,1) both' }}>
          <Icons.Zap size={16} color="#FFD700" filled />
          <span className="text-[#FFD700] text-xl font-black tracking-tight">+{xpEarned} XP</span>
        </div>

        {/* Subtitle */}
        <p className="text-white/55 text-[15px] text-center leading-relaxed max-w-[280px] mb-4">
          {correct ? '¡Dominaste el vocabulario de este short!' : 'No pasa nada — aprender también es equivocarse. ¡Vuelves más fuerte!'}
        </p>

        {/* Streak */}
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-5"
          style={{ background: 'rgba(255,176,0,0.1)', border: '1px solid rgba(255,176,0,0.25)', animation: 'scaleIn 0.4s 0.5s cubic-bezier(0.34,1.56,0.64,1) both' }}>
          <span className="text-xl">🔥</span>
          <span className="text-[#FFD700] text-sm font-bold">{streak} día{streak !== 1 ? 's' : ''} de racha</span>
        </div>

        {/* Stats */}
        <div className="flex gap-2.5 w-full mb-4">
          {[
            { icon: '🌍', label: 'Acento', value: accent, color: '#FF6F61' },
            { icon: '📖', label: 'Nivel',  value: level,  color: '#FBBF24' },
            { icon: '🎯', label: 'Tema',   value: topic,  color: '#60A5FA' },
          ].map(stat => (
            <div key={stat.label} className="flex-1 rounded-2xl p-3 text-center"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="text-xl mb-1">{stat.icon}</div>
              <div className="font-bold text-[15px]" style={{ color: stat.color }}>{decodeURIComponent(stat.value)}</div>
              <div className="text-white/40 text-[10px] mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Vocab recap */}
        {vocab && (
          <div className="w-full rounded-2xl p-4 mb-5"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-2 mb-2">
              <span>💡</span>
              <span className="text-white/45 text-[11px] font-bold tracking-wider">VOCABULARIO APRENDIDO</span>
            </div>
            <div className="text-coral font-bold text-[16px] italic mb-1">"{decodeURIComponent(vocab)}"</div>
            <div className="text-white/55 text-[13px]">{decodeURIComponent(vocabDef)}</div>
          </div>
        )}

        {/* Continue */}
        <button
          onClick={() => router.push('/feed')}
          className="w-full py-4 rounded-full text-white font-bold text-[16px] transition-all"
          style={{ background: 'linear-gradient(135deg, #FF6F61, #FF8E6B)', boxShadow: '0 6px 24px rgba(255,111,97,0.38)' }}>
          {correct ? 'Seguir aprendiendo →' : 'Intentar otro short →'}
        </button>
      </div>
    </div>
  )
}
