'use client'
import { useState, useTransition } from 'react'
import { saveOnboarding } from '@/lib/actions/profile'

const SLIDES = [
  { emoji: '🌍', title: 'Inglés invisible', subtitle: 'Aprende mientras disfrutas. Sin libros, sin aburrirte. Solo el inglés que el mundo realmente usa.', bg: 'radial-gradient(circle at 60% 30%, rgba(255,111,97,0.18) 0%, transparent 60%)' },
  { emoji: '🎬', title: 'Shorts reales', subtitle: 'Escucha a nativos de todo el mundo. EE.UU., Reino Unido, Australia, Irlanda… cada acento, cada cultura.', bg: 'radial-gradient(circle at 40% 70%, rgba(96,165,250,0.18) 0%, transparent 60%)' },
  { emoji: '⚡', title: 'Retos en 10s', subtitle: 'Un micro-challenge después de cada short. Vocabulario real en contexto. Tu cerebro aprende sin darse cuenta.', bg: 'radial-gradient(circle at 70% 50%, rgba(167,139,250,0.18) 0%, transparent 60%)' },
  { emoji: '🗺️', title: 'Conquista el mundo', subtitle: 'Desbloquea dialectos y culturas. Sigue tu progreso en el mapa mundial del inglés.', bg: 'radial-gradient(circle at 30% 40%, rgba(251,191,36,0.18) 0%, transparent 60%)' },
]

const LEVELS = [
  { id: 'A1', label: 'A1 – Principiante', desc: 'Muy pocas bases' },
  { id: 'A2', label: 'A2 – Básico', desc: 'Entiendo lo esencial' },
  { id: 'B1', label: 'B1 – Intermedio', desc: 'Me defiendo bastante bien' },
  { id: 'B2', label: 'B2 – Avanzado', desc: 'Fluido en muchas situaciones' },
  { id: 'C1', label: 'C1 – Competente', desc: 'Casi nativo' },
]

const GOALS = [
  { id: 'travel',  emoji: '✈️', label: 'Viajar',  desc: 'Comunicarme en viajes' },
  { id: 'work',    emoji: '💼', label: 'Trabajo',  desc: 'Inglés profesional' },
  { id: 'culture', emoji: '🎬', label: 'Cultura',  desc: 'Series, música, memes' },
  { id: 'exam',    emoji: '📝', label: 'Examen',   desc: 'IELTS, TOEFL, Cambridge' },
]

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [level, setLevel] = useState<string | null>(null)
  const [goal, setGoal]   = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const totalSteps = SLIDES.length + 2
  const isSlide    = step < SLIDES.length
  const isLevel    = step === SLIDES.length
  const isGoal     = step === SLIDES.length + 1
  const slide      = SLIDES[step]

  const handleFinish = () => {
    if (!level || !goal) return
    startTransition(() => saveOnboarding(level, goal))
  }

  return (
    <div className="h-full flex flex-col" style={{ background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)' }}>

      {/* Slide content */}
      {isSlide && (
        <div className="flex-1 relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: slide.bg }} />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8">
            <div className="w-28 h-28 rounded-[32px] flex items-center justify-center text-5xl mb-9"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 12px 40px rgba(0,0,0,0.3)' }}>
              {slide.emoji}
            </div>
            <h1 className="text-[28px] font-black text-white text-center leading-tight tracking-tight mb-3">{slide.title}</h1>
            <p className="text-white/55 text-[16px] text-center leading-relaxed max-w-xs">{slide.subtitle}</p>
          </div>
        </div>
      )}

      {/* Level step */}
      {isLevel && (
        <div className="flex-1 overflow-y-auto px-6 pt-16 pb-4 anim-slideUp">
          <h2 className="text-2xl font-black text-white mb-1 tracking-tight">¿Cuál es tu nivel?</h2>
          <p className="text-white/45 text-sm mb-6">Sé honesto — así personalizamos tu experiencia.</p>
          <div className="flex flex-col gap-2.5">
            {LEVELS.map(lv => (
              <button key={lv.id} onClick={() => setLevel(lv.id)}
                className="px-4 py-3.5 rounded-2xl flex items-center justify-between transition-all"
                style={{
                  background: level === lv.id ? 'rgba(255,111,97,0.18)' : 'rgba(255,255,255,0.05)',
                  border: `1.5px solid ${level === lv.id ? '#FF6F61' : 'rgba(255,255,255,0.1)'}`,
                }}>
                <div className="text-left">
                  <div className="text-white font-semibold text-[15px]">{lv.label}</div>
                  <div className="text-white/45 text-xs mt-0.5">{lv.desc}</div>
                </div>
                {level === lv.id && (
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#FF6F61' }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Goal step */}
      {isGoal && (
        <div className="flex-1 overflow-y-auto px-6 pt-16 pb-4 anim-slideUp">
          <h2 className="text-2xl font-black text-white mb-1 tracking-tight">¿Cuál es tu meta?</h2>
          <p className="text-white/45 text-sm mb-6">Personalizamos el contenido según tu objetivo.</p>
          <div className="grid grid-cols-2 gap-2.5">
            {GOALS.map(g => (
              <button key={g.id} onClick={() => setGoal(g.id)}
                className="p-5 rounded-[18px] flex flex-col items-center gap-2 transition-all"
                style={{
                  background: goal === g.id ? 'rgba(255,111,97,0.18)' : 'rgba(255,255,255,0.05)',
                  border: `1.5px solid ${goal === g.id ? '#FF6F61' : 'rgba(255,255,255,0.1)'}`,
                }}>
                <span className="text-3xl">{g.emoji}</span>
                <span className="text-white font-bold text-sm">{g.label}</span>
                <span className="text-white/45 text-[11px] text-center leading-tight">{g.desc}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bottom bar */}
      <div className="px-6 pb-10 pt-4 flex items-center justify-between flex-shrink-0">
        {/* Progress dots */}
        <div className="flex gap-1.5 items-center">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className="h-1 rounded-full transition-all duration-300"
              style={{ width: i === step ? 20 : 6, background: i === step ? '#FF6F61' : 'rgba(255,255,255,0.2)' }} />
          ))}
        </div>

        {/* Action button */}
        {isSlide && (
          <div className="flex items-center gap-3">
            {step < SLIDES.length - 1 && (
              <button onClick={() => setStep(SLIDES.length - 1)} className="text-white/35 text-sm">Saltar</button>
            )}
            <button
              onClick={() => setStep(s => s + 1)}
              className="px-5 py-3 rounded-full text-white font-bold text-sm transition-all"
              style={{ background: 'linear-gradient(135deg, #FF6F61, #FF8E6B)', boxShadow: '0 4px 18px rgba(255,111,97,0.35)' }}>
              {step === SLIDES.length - 1 ? 'Comenzar' : 'Siguiente'}
            </button>
          </div>
        )}

        {isLevel && (
          <button
            onClick={() => level && setStep(s => s + 1)}
            disabled={!level}
            className="px-6 py-3 rounded-full text-white font-bold text-sm transition-all"
            style={{ background: 'linear-gradient(135deg, #FF6F61, #FF8E6B)', boxShadow: '0 4px 18px rgba(255,111,97,0.35)', opacity: level ? 1 : 0.4 }}>
            Continuar →
          </button>
        )}

        {isGoal && (
          <button
            onClick={handleFinish}
            disabled={!goal || isPending}
            className="px-6 py-3 rounded-full text-white font-bold text-sm transition-all"
            style={{ background: 'linear-gradient(135deg, #FF6F61, #FF8E6B)', boxShadow: '0 4px 18px rgba(255,111,97,0.35)', opacity: goal && !isPending ? 1 : 0.4 }}>
            {isPending ? 'Guardando…' : '¡Empezar! 🚀'}
          </button>
        )}
      </div>
    </div>
  )
}
