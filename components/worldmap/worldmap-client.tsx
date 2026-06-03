'use client'
import { useState } from 'react'
import type { Region } from '@/lib/data/regions'
import { MAP_CONNECTIONS } from '@/lib/data/regions'
import * as Icons from '@/components/icons'

type RegionWithStats = Region & { xp: number; stars: number; lessons: number; unlocked: boolean; correctRate: number }

function StarMini({ filled }: { filled: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill={filled ? '#FFD700' : 'none'} stroke={filled ? '#FFD700' : 'rgba(255,255,255,0.25)'} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  )
}

function RegionSheet({ region, onClose }: { region: RegionWithStats; onClose: () => void }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 rounded-t-3xl p-6 pb-8 z-20 anim-slideUp"
      style={{ background: 'linear-gradient(180deg, #1C1614, #141010)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 -8px 40px rgba(0,0,0,0.5)' }}>
      <div className="w-9 h-1 rounded-full mx-auto mb-5" style={{ background: 'rgba(255,255,255,0.15)' }} />

      <div className="flex items-center gap-3 mb-4">
        <div className="w-14 h-14 rounded-[18px] flex items-center justify-center text-[28px]"
          style={{ background: region.unlocked ? 'rgba(255,111,97,0.15)' : 'rgba(255,255,255,0.06)', border: `2px solid ${region.unlocked ? '#FF6F61' : 'rgba(255,255,255,0.1)'}` }}>
          {region.unlocked ? region.flag : '🔒'}
        </div>
        <div>
          <h3 className="text-white text-xl font-black tracking-tight">{region.name} English</h3>
          <div className="text-white/45 text-sm">{region.country}</div>
        </div>
        {!region.unlocked && (
          <div className="ml-auto rounded-full px-3 py-1 text-[11px] font-bold text-white/45"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
            BLOQUEADO
          </div>
        )}
      </div>

      {region.unlocked ? (
        <>
          <div className="flex gap-1.5 mb-4">
            {[0, 1, 2].map(i => <StarMini key={i} filled={i < region.stars} />)}
          </div>
          <div className="flex gap-2.5 mb-5">
            {[
              { emoji: '⚡', label: 'XP Total', value: region.xp, color: '#FF6F61' },
              { emoji: '📚', label: 'Lecciones', value: region.lessons, color: '#FFB08A' },
              { emoji: '🎯', label: 'Precisión', value: `${region.correctRate}%`, color: '#FBBF24' },
            ].map(s => (
              <div key={s.label} className="flex-1 rounded-2xl p-2.5 text-center"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="text-xl mb-1">{s.emoji}</div>
                <div className="font-bold text-[16px]" style={{ color: s.color }}>{s.value}</div>
                <div className="text-white/40 text-[10px]">{s.label}</div>
              </div>
            ))}
          </div>
          <button className="w-full py-3.5 rounded-full text-white font-bold text-sm"
            style={{ background: 'linear-gradient(135deg, #FF6F61, #FF8E6B)', boxShadow: '0 4px 18px rgba(255,111,97,0.35)' }}>
            {region.stars === 3 ? 'Repasar ↩' : 'Continuar →'}
          </button>
        </>
      ) : (
        <>
          <p className="text-white/45 text-[14px] leading-relaxed mb-4">
            Completa más retos para desbloquear {region.name} English.
          </p>
          <button className="w-full py-3.5 rounded-full text-white/50 font-bold text-sm"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
            Ver requisitos
          </button>
        </>
      )}

      <button onClick={onClose}
        className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: 'rgba(255,255,255,0.08)' }}>
        <Icons.X size={15} color="rgba(255,255,255,0.6)" />
      </button>
    </div>
  )
}

export function WorldmapClient({ regions, totalXP, streak }: { regions: RegionWithStats[]; totalXP: number; streak: number }) {
  const [selected, setSelected] = useState<RegionWithStats | null>(null)
  const unlockedCount = regions.filter(r => r.unlocked).length

  const indexMap = Object.fromEntries(regions.map((r, i) => [r.id, i]))

  return (
    <div className="h-full flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1a1416 0%, #0a0809 100%)' }}>

      {/* Header */}
      <div className="pt-14 px-6 pb-3">
        <h1 className="text-[26px] font-black text-white tracking-tight">🗺️ Tu viaje inglés</h1>
        <p className="text-white/45 text-sm mt-1">{unlockedCount} de {regions.length} dialectos desbloqueados</p>
      </div>

      {/* XP bar */}
      <div className="px-6 mb-2">
        <div className="p-3 rounded-2xl flex items-center gap-3"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl"
            style={{ background: 'rgba(255,111,97,0.15)' }}>⚡</div>
          <div className="flex-1">
            <div className="flex justify-between mb-1.5">
              <span className="text-white text-[13px] font-bold">XP Total</span>
              <span className="text-coral text-[13px] font-black">{totalXP} XP</span>
            </div>
            <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <div className="h-full rounded-full transition-all"
                style={{ width: `${Math.min((totalXP / 1000) * 100, 100)}%`, background: 'linear-gradient(90deg, #FF6F61, #FFB08A)' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative mx-4"
        style={{ marginBottom: selected ? 220 : 0, transition: 'margin-bottom 0.3s ease' }}>

        {/* SVG lines between connected nodes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {MAP_CONNECTIONS.map(([a, b], i) => {
            const ra = regions[indexMap[a]]
            const rb = regions[indexMap[b]]
            if (!ra || !rb) return null
            return (
              <line key={i}
                x1={`${ra.x + 3.5}%`} y1={`${ra.y + 5}%`}
                x2={`${rb.x + 3.5}%`} y2={`${rb.y + 5}%`}
                stroke="rgba(255,111,97,0.15)" strokeWidth="1" strokeDasharray="4 4"
              />
            )
          })}
        </svg>

        {/* Region nodes */}
        {regions.map(region => (
          <button
            key={region.id}
            onClick={() => setSelected(selected?.id === region.id ? null : region)}
            className="absolute flex flex-col items-center gap-1 transition-transform"
            style={{
              left: `${region.x}%`,
              top: `${region.y}%`,
              transform: selected?.id === region.id ? 'scale(1.15)' : 'scale(1)',
              transition: 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)',
            }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-[22px]"
              style={{
                background: region.unlocked ? 'rgba(255,111,97,0.18)' : 'rgba(255,255,255,0.05)',
                border: `2px solid ${region.unlocked ? (region.stars === 3 ? '#FF6F61' : '#FBBF24') : 'rgba(255,255,255,0.12)'}`,
                boxShadow: region.unlocked ? `0 0 18px rgba(255,111,97,${region.stars > 0 ? 0.3 : 0.15})` : 'none',
              }}>
              {region.unlocked ? region.flag : <Icons.Lock size={18} color="rgba(255,255,255,0.3)" />}
            </div>
            {region.unlocked && region.stars > 0 && (
              <div className="flex gap-0.5">
                {[0, 1, 2].map(i => <StarMini key={i} filled={i < region.stars} />)}
              </div>
            )}
            <span className="text-[9px] font-bold whitespace-nowrap"
              style={{ color: region.unlocked ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.3)' }}>
              {region.country}
            </span>
          </button>
        ))}
      </div>

      {selected && <RegionSheet region={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
