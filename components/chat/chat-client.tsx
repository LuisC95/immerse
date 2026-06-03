'use client'
import { useEffect, useRef, useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { TextStreamChatTransport } from 'ai'
import * as Icons from '@/components/icons'

const SUGGESTIONS = [
  "What's the difference between 'make' and 'do'?",
  'Can we practice a job interview?',
  'Explain the idiom "break a leg"',
  'How do I sound more natural?',
]

function formatMsg(text: string) {
  return text.split('\n').map((line, i, arr) => {
    const segs = line.split(/(\*\*[^*]+\*\*)/g)
    return (
      <span key={i}>
        {segs.map((seg, j) =>
          seg.startsWith('**') && seg.endsWith('**')
            ? <strong key={j} className="text-white font-bold">{seg.slice(2, -2)}</strong>
            : seg
        )}
        {i < arr.length - 1 && <br />}
      </span>
    )
  })
}

function getTextContent(msg: { parts?: Array<{ type: string; text?: string }>; content?: string }): string {
  if (msg.parts) {
    return msg.parts.filter((p) => p.type === 'text').map((p) => p.text ?? '').join('')
  }
  return msg.content ?? ''
}

export function ChatClient({ history }: { history: { role: string; content: string }[] }) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [input, setInput] = useState('')

  const { messages, sendMessage, status } = useChat({
    transport: new TextStreamChatTransport({ api: '/api/chat' }),
    messages: [
      { id: 'welcome-1', role: 'assistant' as const, parts: [{ type: 'text' as const, text: "Hey! I'm Alex, your English coach 👋\nI'm here to help you practice real conversations. What would you like to work on today?" }] },
      { id: 'welcome-2', role: 'assistant' as const, parts: [{ type: 'text' as const, text: "You can ask me anything in English — or Spanish if you're stuck. No judgement here! 😊" }] },
      ...history.map((m, i) => ({
        id: `h${i}`,
        role: m.role as 'user' | 'assistant',
        parts: [{ type: 'text' as const, text: m.content }],
      })),
    ],
  })

  const isLoading = status === 'streaming' || status === 'submitted'

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isLoading])

  const submit = () => {
    const text = input.trim()
    if (!text || isLoading) return
    setInput('')
    sendMessage({ text })
  }

  const sendSuggestion = (text: string) => {
    setInput('')
    sendMessage({ text })
  }

  return (
    <div className="h-full flex flex-col" style={{ background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)' }}>
      {/* Header */}
      <div className="pt-14 px-5 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #FF6F61, #FFB08A)' }}>🤖</div>
          <div>
            <div className="text-white font-black text-[17px]">Alex</div>
            <div className="flex items-center gap-1.5 text-white/45 text-[12px]">
              <div className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              Tu coach de inglés · IA
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-2.5">
        {messages.map(msg => (
          <div key={msg.id} className={`flex anim-fadeIn ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={msg.role === 'user' ? 'bubble-user' : 'bubble-ai'}>
              {formatMsg(getTextContent(msg))}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start anim-fadeIn">
            <div className="bubble-ai flex items-center gap-1.5 py-3">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-2 h-2 rounded-full bg-white/40 anim-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      {messages.length <= 3 && (
        <div className="overflow-x-auto px-4 py-2">
          <div className="flex gap-2 pb-1" style={{ width: 'max-content' }}>
            {SUGGESTIONS.map((s, i) => (
              <button key={i} onClick={() => sendSuggestion(s)}
                className="flex-shrink-0 rounded-full px-3.5 py-2 text-white/70 text-[13px] font-medium whitespace-nowrap"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex items-center gap-2 px-4 py-3 pb-5 border-t border-white/[0.06]">
        <div className="flex-1 flex items-center rounded-2xl px-4 py-2.5"
          style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() } }}
            placeholder="Ask Alex anything…"
            className="flex-1 bg-transparent text-white text-[15px] placeholder:text-white/30 outline-none"
          />
        </div>
        <button onClick={submit} disabled={!input.trim() || isLoading}
          className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
          style={{
            background: input.trim() && !isLoading ? 'linear-gradient(135deg, #FF6F61, #FF8E6B)' : 'rgba(255,255,255,0.08)',
            opacity: isLoading ? 0.5 : 1,
          }}>
          <Icons.Send size={17} color={input.trim() && !isLoading ? '#fff' : 'rgba(255,255,255,0.35)'} />
        </button>
      </div>
    </div>
  )
}
