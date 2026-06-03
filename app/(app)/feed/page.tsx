import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { FeedClient } from '@/components/feed/feed-client'

export default async function FeedPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [{ data: shorts }, { data: interactions }] = await Promise.all([
    supabase.from('shorts').select('*').order('sort_order'),
    supabase.from('interactions').select('*').eq('user_id', user.id),
  ])

  return (
    <div className="h-full">
      <FeedClient shorts={shorts ?? []} interactions={interactions ?? []} />
    </div>
  )
}
