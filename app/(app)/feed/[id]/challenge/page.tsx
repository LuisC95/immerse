import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ChallengeClient } from '@/components/challenge/challenge-client'

export default async function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: short } = await supabase.from('shorts').select('*').eq('id', Number(id)).single()
  if (!short) notFound()

  return <ChallengeClient short={short} />
}
