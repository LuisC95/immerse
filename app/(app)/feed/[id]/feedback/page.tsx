import { FeedbackClient } from '@/components/feedback/feedback-client'
import { createClient } from '@/lib/supabase/server'

export default async function FeedbackPage({
  searchParams,
}: {
  searchParams: Promise<{ correct?: string; xp?: string; vocab?: string; vocab_def?: string; level?: string; accent?: string; topic?: string }>
}) {
  const sp = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = user
    ? await supabase.from('profiles').select('streak').eq('id', user.id).single()
    : { data: null }

  return (
    <FeedbackClient
      correct={sp.correct === '1'}
      xpEarned={Number(sp.xp ?? 0)}
      vocab={sp.vocab ?? ''}
      vocabDef={sp.vocab_def ?? ''}
      level={sp.level ?? ''}
      accent={sp.accent ?? ''}
      topic={sp.topic ?? ''}
      streak={(profile as { streak?: number } | null)?.streak ?? 1}
    />
  )
}
