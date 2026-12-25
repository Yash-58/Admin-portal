import React from 'react'
import {
  LayoutDashboard,
  Users,
  Tags,
  MapPin,
  ShieldAlert,
  UsersRound,
  BarChart3,
  FileText,
  Settings,
  Puzzle,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { RakshTagLogo } from './Logo'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'tags', label: 'Tags & Devices', icon: Tags },
  { id: 'tracking', label: 'Live Tracking', icon: MapPin },
  { id: 'alerts', label: 'Safety Alerts', icon: ShieldAlert, hasAlertBadge: true },
  { id: 'groups', label: 'Family Groups', icon: UsersRound },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'integrations', label: 'Integrations', icon: Puzzle },
]

export function Sidebar({
  activeTab,
  onSelectTab,
  activeAlertCount,
  darkMode,
  onToggleTheme,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] shrink-0 flex-col border-r border-slate-800/80 bg-[#0b1220] text-slate-300 transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="relative flex flex-col items-center justify-center px-5 pb-4 pt-6">
          <button
            onClick={onCloseMobile}
            className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              onSelectTab('dashboard')
              onCloseMobile()
            }}
            className="cursor-pointer focus:outline-none"
          >
            <RakshTagLogo />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3.5 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id)
                  onCloseMobile()
                }}
                className={`group flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-all duration-150 ${
                  active
                    ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-[0_8px_20px_-6px_rgba(20,184,166,0.55)]'
                    : 'text-slate-300/85 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                      active ? 'text-white' : 'text-slate-400 group-hover:text-teal-300'
                    }`}
                    strokeWidth={active ? 2.2 : 1.85}
                  />
                  <span>{item.label}</span>
                </span>
                {item.hasAlertBadge && activeAlertCount > 0 && (
                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                      active
                        ? 'bg-white text-rose-600'
                        : 'bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.45)]'
                    }`}
                  >
                    {activeAlertCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* System Status Sparkline Card */}
        <div className="px-3.5 pb-2 pt-3">
          <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-b from-[#111c30] to-[#0d1626] p-3.5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[12.5px] font-semibold text-white">System Status</span>
            </div>
            <p className="mt-1 text-[11.5px] font-medium text-emerald-400">
              All Services Online
            </p>
            <svg viewBox="0 0 180 38" className="mt-2.5 h-8 w-full overflow-visible">
              <defs>
                <linearGradient id="sidebarPulseFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 28 C18 28, 22 14, 40 20 C58 26, 66 32, 86 24 C106 16, 114 26, 134 14 C150 6, 162 12, 180 6 L180 38 L0 38 Z"
                fill="url(#sidebarPulseFill)"
              />
              <path
                d="M0 28 C18 28, 22 14, 40 20 C58 26, 66 32, 86 24 C106 16, 114 26, 134 14 C150 6, 162 12, 180 6"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="180" cy="6" r="3" fill="#5eead4" />
            </svg>
          </div>
        </div>

        {/* Footer Version + Theme Toggle */}
        <div className="flex items-center justify-between px-5 pb-4 pt-2 text-[12px] text-slate-400">
          <span className="font-medium tracking-wide text-slate-500">v1.0.0</span>
          <button
            onClick={onToggleTheme}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-teal-500/40 hover:text-teal-300"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle color theme"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </aside>
    </>
  )
}
