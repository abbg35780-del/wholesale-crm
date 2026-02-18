'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { LayoutGrid, Phone, Wrench, MessageSquare, Home, Users, LogOut } from 'lucide-react'
import { useCRM } from '@/lib/CRMContext'
import { MOCK_USERS } from '@/lib/mockData'

const NAV_ITEMS = [
  { label: 'Leads Pipeline', href: '/leads', icon: LayoutGrid },
  { label: 'Call Workspace', href: '/workspace', icon: Phone },
  { label: 'Tools Hub', href: '/tools', icon: Wrench },
  { label: 'Feedback', href: '/feedback', icon: MessageSquare },
]

function getInitials(name: string): string {
  const parts = name.trim().split(' ')
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

export default function Navigation() {
  const pathname = usePathname()
  const { currentUser, setCurrentUser, isSupabaseConfigured, signOut } = useCRM()

  function handleSwitchUser() {
    const currentIndex = MOCK_USERS.findIndex((u) => u.id === currentUser.id)
    const nextIndex = (currentIndex + 1) % MOCK_USERS.length
    setCurrentUser(MOCK_USERS[nextIndex])
  }

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-100 flex flex-col z-40">
      {/* Brand */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-gray-100">
        <div className="flex items-center justify-center w-8 h-8 bg-indigo-600 rounded-lg">
          <Home size={18} className="text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight text-indigo-700">WholesaleCRM</span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 inset-y-1.5 w-0.5 bg-indigo-600 rounded-r-full" />
              )}
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="border-t border-gray-100 px-4 py-4">
        <div className="flex items-start gap-3 mb-3">
          {/* Avatar */}
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-indigo-600 text-white text-sm font-semibold flex-shrink-0">
            {getInitials(currentUser.name)}
          </div>

          {/* User info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate">{currentUser.name}</p>
            <p className="text-xs text-gray-500 truncate">{currentUser.email}</p>
            <span
              className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium ${
                currentUser.role === 'manager'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-indigo-100 text-indigo-700'
              }`}
            >
              {currentUser.role === 'manager' ? 'Manager' : 'Rep'}
            </span>
          </div>
        </div>

        {isSupabaseConfigured ? (
          <button
            onClick={signOut}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        ) : (
          <button
            onClick={handleSwitchUser}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Users size={14} />
            Switch User
          </button>
        )}
      </div>
    </aside>
  )
}
