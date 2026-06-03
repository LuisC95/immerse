import { streamText } from 'ai'
import { deepseek, ALEX_SYSTEM_PROMPT } from '@/lib/ai/deepseek'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = streamText({
    model: deepseek('deepseek-chat'),
    system: ALEX_SYSTEM_PROMPT,
    messages,
    onFinish: async ({ text }) => {
      try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        const lastUserMsg = [...messages].reverse().find((m: { role: string }) => m.role === 'user')
        if (lastUserMsg) {
          await supabase.from('chat_messages').insert([
            { user_id: user.id, role: 'user', content: lastUserMsg.content },
            { user_id: user.id, role: 'assistant', content: text },
          ])
        }
      } catch {
        // Best-effort persistence — don't break the stream
      }
    },
  })

  return result.toTextStreamResponse()
}
