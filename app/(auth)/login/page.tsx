'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    const supabase = createClient()
    await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    })
    setSent(true)
    setLoading(false)
  }

  return (
    <div className="h-full flex flex-col items-center justify-center px-8"
      style={{ background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)' }}>

      {/* Logo */}
      <div className="mb-10 text-center">
        <div className="w-20 h-20 rounded-[28px] flex items-center justify-center text-4xl mx-auto mb-4"
          style={{ background: 'linear-gradient(135deg, #FF6F61, #FFB08A)', boxShadow: '0 8px 32px rgba(255,111,97,0.35)' }}>
          🌍
        </div>
        <h1 className="text-3xl font-black tracking-tight text-white">Immerse</h1>
        <p className="text-white/50 text-sm mt-1">Inglés invisible</p>
      </div>

      {sent ? (
        <div className="anim-scaleIn text-center">
          <div className="text-5xl mb-4">📬</div>
          <h2 className="text-xl font-bold text-white mb-2">Revisa tu email</h2>
          <p className="text-white/50 text-sm leading-relaxed">
            Te enviamos un enlace mágico a<br />
            <span className="text-coral font-semibold">{email}</span>
          </p>
          <button
            onClick={() => setSent(false)}
            className="mt-6 text-white/40 text-sm underline"
          >
            Usar otro email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="w-full max-w-sm anim-slideUp">
          <h2 className="text-2xl font-black text-white mb-2 tracking-tight">Empezar ahora</h2>
          <p className="text-white/50 text-sm mb-6 leading-relaxed">
            Sin contraseñas. Te enviamos un enlace mágico.
          </p>

          <div className="mb-3">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              className="w-full px-4 py-3.5 rounded-2xl text-white text-[15px] outline-none"
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1.5px solid rgba(255,255,255,0.12)',
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading || !email}
            className="w-full py-4 rounded-full text-white font-bold text-[17px] tracking-tight transition-all"
            style={{
              background: 'linear-gradient(135deg, #FF6F61, #FF8E6B)',
              boxShadow: '0 6px 24px rgba(255,111,97,0.38)',
              opacity: loading || !email ? 0.5 : 1,
            }}
          >
            {loading ? 'Enviando…' : 'Continuar →'}
          </button>

          <p className="text-center text-white/30 text-xs mt-5 leading-relaxed">
            Al continuar aceptas nuestros Términos de Servicio
          </p>
        </form>
      )}
    </div>
  )
}
