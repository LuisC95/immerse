'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import * as Icons from '@/components/icons'

const TABS = [
  { href: '/feed',     label: 'Feed',   Icon: Icons.Play  },
  { href: '/worldmap', label: 'Mundo',  Icon: Icons.Globe },
  { href: '/chat',     label: 'Chat',   Icon: Icons.Chat  },
  { href: '/profile',  label: 'Perfil', Icon: Icons.User  },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[68px] flex border-t border-white/[0.07] bg-[rgba(14,10,10,0.94)] backdrop-blur-xl z-50">
      {TABS.map(({ href, label, Icon }) => {
        const active = pathname.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-1 flex-col items-center justify-center gap-[3px] transition-colors ${
              active ? 'text-coral' : 'text-white/40'
            }`}
          >
            <Icon size={22} />
            <span className="text-[10px] font-semibold tracking-[0.3px]">{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
