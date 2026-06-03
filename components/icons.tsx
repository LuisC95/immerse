import { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const Icon = ({ size = 24, children, ...props }: IconProps & { children: React.ReactNode }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={1.6}
    strokeLinecap="round" strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
)

export const Play      = (p: IconProps) => <Icon {...p}><path d="M5 3l14 9-14 9V3z" fill="currentColor" stroke="none"/></Icon>
export const Home      = (p: IconProps) => <Icon {...p}><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></Icon>
export const Globe     = (p: IconProps) => <Icon {...p}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></Icon>
export const Chat      = (p: IconProps) => <Icon {...p}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></Icon>
export const User      = (p: IconProps) => <Icon {...p}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></Icon>
export const Heart     = (p: IconProps & { filled?: boolean }) => <Icon {...p} fill={p.filled ? (p.color ?? 'currentColor') : 'none'} stroke={p.color ?? 'currentColor'}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></Icon>
export const Bookmark  = (p: IconProps & { filled?: boolean }) => <Icon {...p} fill={p.filled ? 'currentColor' : 'none'}><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></Icon>
export const Star      = (p: IconProps & { filled?: boolean }) => <Icon {...p} fill={p.filled ? '#FFD700' : 'none'} stroke={p.filled ? '#FFD700' : 'currentColor'}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></Icon>
export const Check     = (p: IconProps) => <Icon {...p}><polyline points="20 6 9 17 4 12"/></Icon>
export const X         = (p: IconProps) => <Icon {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Icon>
export const ArrowLeft = (p: IconProps) => <Icon {...p}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></Icon>
export const ChevronRight = (p: IconProps) => <Icon {...p}><polyline points="9 18 15 12 9 6"/></Icon>
export const Fire      = (p: IconProps) => <Icon {...p} strokeWidth={1.4}><path d="M12 2c0 0-6 4-6 9a6 6 0 0012 0c0-5-6-9-6-9z"/><path d="M12 2s2 4 2 7a2 2 0 01-4 0c0-3 2-7 2-7z" fill="currentColor" stroke="none"/></Icon>
export const Zap       = (p: IconProps & { filled?: boolean }) => <Icon {...p} fill={p.filled ? '#FFD700' : 'none'}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor"/></Icon>
export const Lock      = (p: IconProps) => <Icon {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></Icon>
export const Send      = (p: IconProps) => <Icon {...p}><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></Icon>
export const Target    = (p: IconProps) => <Icon {...p}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></Icon>
export const Sparkle   = (p: IconProps) => <Icon {...p} fill="none"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" fill="#FFD700" stroke="#FFD700" strokeWidth={0.5}/></Icon>
export const Mic       = (p: IconProps) => <Icon {...p}><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 9v3a7 7 0 0014 0V9"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></Icon>
export const Trophy    = (p: IconProps) => <Icon {...p}><path d="M6 9H3l1 6h2m12-6h3l-1 6h-2M6 9V4h12v5M6 9a6 6 0 0012 0"/><line x1="12" y1="15" x2="12" y2="19"/><line x1="8" y1="19" x2="16" y2="19"/></Icon>
