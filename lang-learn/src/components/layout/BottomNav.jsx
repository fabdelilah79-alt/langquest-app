import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Home, BookOpen, BarChart3, Trophy, User } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/dashboard', icon: Home, labelKey: 'nav.home' },
  { path: '/plan', icon: BookOpen, labelKey: 'nav.plan' },
  { path: '/stats', icon: BarChart3, labelKey: 'nav.stats' },
  { path: '/achievements', icon: Trophy, labelKey: 'nav.achievements' },
  { path: '/profile', icon: User, labelKey: 'nav.profile' },
]

export default function BottomNav() {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="fixed bottom-0 inset-x-0 bg-dark-800/95 backdrop-blur-lg border-t border-dark-600 z-50">
      <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
        {NAV_ITEMS.map(item => {
          const isActive = location.pathname === item.path ||
            (item.path === '/dashboard' && location.pathname === '/')
          const Icon = item.icon

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300 min-w-[60px] ${
                isActive
                  ? 'text-neon-green'
                  : 'text-white/40 hover:text-white/60'
              }`}
            >
              <div className={`relative ${isActive ? 'scale-110' : ''} transition-transform`}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.5} />
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-neon-green" />
                )}
              </div>
              <span className="text-[10px] font-medium">{t(item.labelKey)}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
