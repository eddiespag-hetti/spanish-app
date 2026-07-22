import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'Learn', icon: '🏠', end: true },
  { to: '/review', label: 'Review', icon: '🔁', end: false },
  { to: '/profile', label: 'Profile', icon: '🙋', end: false },
]

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 flex border-t border-neutral-200 bg-white pb-[env(safe-area-inset-bottom)]">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-semibold ${
              isActive ? 'text-emerald-600' : 'text-neutral-400'
            }`
          }
        >
          <span className="text-xl">{tab.icon}</span>
          {tab.label}
        </NavLink>
      ))}
    </nav>
  )
}
