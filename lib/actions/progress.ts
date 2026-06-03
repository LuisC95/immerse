'use server'
import { createClient } from '@/lib/supabase/server'

export async function recordChallengeResult(
  shortId: number,
  correct: boolean,
  xpEarned: number,
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  await supabase.from('interactions').upsert(
    {
      user_id: user.id,
      short_id: shortId,
      challenge_attempted: true,
      challenge_correct: correct,
      xp_earned: xpEarned,
    },
    { onConflict: 'user_id,short_id' },
  )

  const { data: profile } = await supabase
    .from('profiles')
    .select('xp, challenges_done, streak, last_activity_date, longest_streak')
    .eq('id', user.id)
    .single()

  if (!profile) return

  const today = new Date().toISOString().split('T')[0]
  const lastDate = profile.last_activity_date
  const daysDiff = lastDate
    ? Math.floor((Date.now() - new Date(lastDate).getTime()) / 86400000)
    : 1

  const newStreak = daysDiff === 0
    ? profile.streak
    : daysDiff === 1
      ? profile.streak + 1
      : 1

  await supabase.from('profiles').update({
    xp: profile.xp + xpEarned,
    challenges_done: profile.challenges_done + 1,
    streak: newStreak,
    longest_streak: Math.max(profile.longest_streak, newStreak),
    last_activity_date: today,
  }).eq('id', user.id)
}

export async function toggleLike(shortId: number, liked: boolean) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  await supabase.from('interactions').upsert(
    { user_id: user.id, short_id: shortId, liked },
    { onConflict: 'user_id,short_id' },
  )
}

export async function toggleSave(shortId: number, saved: boolean) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  await supabase.from('interactions').upsert(
    { user_id: user.id, short_id: shortId, saved },
    { onConflict: 'user_id,short_id' },
  )
}
