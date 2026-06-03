import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import * as Icons from '@/components/icons'

const LEVEL_LABELS: Record<string, string> = {
  A1: 'Principiante', A2: 'Elemental', B1: 'Intermedio',
  B2: 'Intermedio alto', C1: 'Avanzado', C2: 'Maestro',
}

const GOAL_LABELS: Record<string, string> = {
  travel: '✈️ Viajar', work: '💼 Trabajo', culture: '🎬 Cultura', exam: '📝 Examen',
}

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { count: savedCount } = await supabase
    .from('interactions')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('saved', true)

  const { count: likedCount } = await supabase
    .from('interactions')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('liked', true)

  const xp = profile?.xp ?? 0
  const streak = profile?.streak ?? 0
  const longestStreak = profile?.longest_streak ?? 0
  const challengesDone = profile?.challenges_done ?? 0
  const level = profile?.level ?? 'B1'
  const goal = profile?.goal ?? 'travel'
  const name = profile?.name ?? user.email?.split('@')[0] ?? 'Usuario'

  const xpToNext = 1000
  const xpProgress = Math.min((xp / xpToNext) * 100, 100)

  const stats = [
    { emoji: '⚡', label: 'XP Total', value: xp, color: '#FF6F61' },
    { emoji: '🔥', label: 'Racha actual', value: `${streak}d`, color: '#FBBF24' },
    { emoji: '🏆', label: 'Mejor racha', value: `${longestStreak}d`, color: '#FFB08A' },
    { emoji: '🎯', label: 'Retos', value: challengesDone, color: '#60A5FA' },
    { emoji: '❤️', label: 'Me gusta', value: likedCount ?? 0, color: '#F472B6' },
    { emoji: '🔖', label: 'Guardados', value: savedCount ?? 0, color: '#34D399' },
  ]

  return (
    <div className="h-full overflow-y-auto" style={{ background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)' }}>

      {/* Header glow */}
      <div className="absolute w-64 h-64 rounded-full top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,111,97,0.12) 0%, transparent 70%)' }} />

      <div className="px-6 pt-16 pb-10">
        {/* Avatar + name */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full flex items-center justify-center text-4xl mb-4"
            style={{ background: 'linear-gradient(135deg, #FF6F61, #FFB08A)', boxShadow: '0 8px 32px rgba(255,111,97,0.35)' }}>
            👤
          </div>
          <h1 className="text-white text-[22px] font-black tracking-tight">{name}</h1>
          <div className="text-white/45 text-sm mt-0.5">{user.email}</div>

          <div className="flex gap-2 mt-3">
            <span className="rounded-full px-3 py-1 text-[12px] font-bold"
              style={{ background: 'rgba(255,111,97,0.15)', color: '#FF6F61', border: '1px solid rgba(255,111,97,0.3)' }}>
              {level} · {LEVEL_LABELS[level]}
            </span>
            <span className="rounded-full px-3 py-1 text-[12px] font-bold"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
              {GOAL_LABELS[goal] ?? goal}
            </span>
          </div>
        </div>

        {/* XP progress */}
        <div className="rounded-2xl p-4 mb-6"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-white text-[13px] font-bold">Nivel de XP</span>
            <span className="font-black text-[13px]" style={{ color: '#FF6F61' }}>{xp} / {xpToNext} XP</span>
          </div>
          <div className="h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <div className="h-full rounded-full transition-all"
              style={{ width: `${xpProgress}%`, background: 'linear-gradient(90deg, #FF6F61, #FFB08A)' }} />
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          {stats.map(s => (
            <div key={s.label} className="rounded-2xl p-3 text-center"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="text-xl mb-1">{s.emoji}</div>
              <div className="font-black text-[17px]" style={{ color: s.color }}>{s.value}</div>
              <div className="text-white/40 text-[10px] mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Streak badge */}
        {streak >= 3 && (
          <div className="rounded-2xl p-4 mb-6 flex items-center gap-3"
            style={{ background: 'rgba(255,176,0,0.08)', border: '1px solid rgba(255,176,0,0.2)' }}>
            <span className="text-3xl">🔥</span>
            <div>
              <div className="text-white font-bold text-[15px]">{streak} días seguidos</div>
              <div className="text-white/45 text-[12px]">¡Sigue así! Tu racha va subiendo 💪</div>
            </div>
          </div>
        )}

        {/* Sign out */}
        <form action="/api/auth/signout" method="POST">
          <button type="submit"
            className="w-full py-3.5 rounded-full font-bold text-sm transition-all"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
            Cerrar sesión
          </button>
        </form>
      </div>
    </div>
  )
}
