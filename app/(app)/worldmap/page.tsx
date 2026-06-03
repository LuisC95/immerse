import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { WorldmapClient } from '@/components/worldmap/worldmap-client'
import { WORLD_REGIONS, COUNTRY_TO_REGION } from '@/lib/data/regions'

export default async function WorldmapPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [{ data: interactions }, { data: profile }] = await Promise.all([
    supabase.from('interactions').select('xp_earned, challenge_correct, short_id, shorts(country)').eq('user_id', user.id),
    supabase.from('profiles').select('xp, streak').eq('id', user.id).single(),
  ])

  // Aggregate XP and stars per region
  const regionXP: Record<string, number> = {}
  const regionCorrect: Record<string, number> = {}
  const regionTotal: Record<string, number> = {}

  for (const ia of (interactions ?? [])) {
    const country = (ia.shorts as { country: string | null } | null)?.country ?? ''
    const regionId = COUNTRY_TO_REGION[country]
    if (!regionId) continue
    regionXP[regionId] = (regionXP[regionId] ?? 0) + ia.xp_earned
    regionTotal[regionId] = (regionTotal[regionId] ?? 0) + 1
    if (ia.challenge_correct) regionCorrect[regionId] = (regionCorrect[regionId] ?? 0) + 1
  }

  const regions = WORLD_REGIONS.map(r => {
    const xp = regionXP[r.id] ?? 0
    const total = regionTotal[r.id] ?? 0
    const correct = regionCorrect[r.id] ?? 0
    const stars = xp >= 150 ? 3 : xp >= 60 ? 2 : xp > 0 ? 1 : 0
    return {
      ...r,
      xp,
      stars,
      lessons: total,
      unlocked: ['us', 'uk', 'au'].includes(r.id) || xp > 0,
      correctRate: total > 0 ? Math.round((correct / total) * 100) : 0,
    }
  })

  return (
    <WorldmapClient
      regions={regions}
      totalXP={(profile as { xp?: number } | null)?.xp ?? 0}
      streak={(profile as { streak?: number } | null)?.streak ?? 1}
    />
  )
}
