import { NavLink } from 'react-router-dom'
import { BookOpen, HeartHandshake, HandHelping } from 'lucide-react'

const TABS = [
  { to: '/', label: 'Sanctuary', Icon: BookOpen, end: true },
  { to: '/mentorship', label: 'Mentorship', Icon: HeartHandshake, soon: true },
  { to: '/outreach', label: 'Outreach', Icon: HandHelping, soon: true },
]

export default function BottomNav() {
  return (
    <nav aria-label="Main" className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-canvas/95 backdrop-blur border-t border-line grid grid-cols-3 pb-[env(safe-area-inset-bottom)]">
      {TABS.map(({ to, label, Icon, end, soon }) => (
        <NavLink key={to} to={to} end={end}
          className={({ isActive }) => `flex flex-col items-center gap-0.5 py-2 text-[11px] ${isActive ? 'text-accent font-medium' : 'text-sage'}`}>
          <Icon size={20} />
          <span>{label}{soon && <span className="ml-1 text-warn">•</span>}</span>
        </NavLink>
      ))}
    </nav>
  )
}
