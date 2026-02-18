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
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white flex flex-col z-40">
      {/* Brand */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-gray-700">
        <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-lg">
          <Home size={18} className="text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight">WholesaleCRM</span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="border-t border-gray-700 px-4 py-4">
        <div className="flex items-start gap-3 mb-3">
          {/* Avatar */}
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-600 text-white text-sm font-semibold flex-shrink-0">
            {getInitials(currentUser.name)}
          </div>

          {/* User info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
            <p className="text-xs text-gray-400 truncate">{currentUser.email}</p>
            <span
              className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium ${
                currentUser.role === 'manager'
                  ? 'bg-green-800 text-green-100'
                  : 'bg-blue-800 text-blue-100'
              }`}
            >
              {currentUser.role === 'manager' ? 'Manager' : 'Rep'}
            </span>
          </div>
        </div>

        {isSupabaseConfigured ? (
          <button
            onClick={signOut}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-gray-300 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        ) : (
          <button
            onClick={handleSwitchUser}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-gray-300 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <Users size={14} />
            Switch User
          </button>
        )}
      </div>
    </aside>
  )
}
