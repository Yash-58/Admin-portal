import React, { useState, useRef, useEffect } from 'react'
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  ShieldAlert,
  Settings,
  LogOut,
  CheckCircle2,
  User,
} from 'lucide-react'

export function Topbar({
  onOpenSearch,
  onOpenMobileMenu,
  alerts,
  onNavigate,
  onResolveAlert,
  onShowToast,
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  const activeAlerts = alerts.filter((a) => a.status === 'Active')

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  return (
    <header className="sticky top-0 z-30 flex h-[72px] shrink-0 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)]/90 px-4 backdrop-blur-md md:px-7">
      <div className="flex flex-1 items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Trigger (Ctrl + K) */}
        <button
          onClick={onOpenSearch}
          className="flex h-11 w-full max-w-[440px] cursor-pointer items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 text-left text-[13.5px] text-[var(--text-muted)] transition hover:border-teal-500/50 hover:bg-[var(--surface)]"
        >
          <span className="flex items-center gap-2.5 truncate">
            <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            <span className="truncate">Search users, tags, or locations...</span>
          </span>
          <kbd className="ml-2 hidden shrink-0 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-muted)] sm:inline-block">
            Ctrl + K
          </kbd>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => {
              setNotifOpen((v) => !v)
              setProfileOpen(false)
            }}
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] transition hover:border-teal-500/40 hover:text-[var(--text-primary)]"
            aria-label="Safety notifications"
          >
            <Bell className="h-[19px] w-[19px]" />
            {activeAlerts.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[var(--surface)] bg-rose-500 px-1 text-[10px] font-bold text-white tabular-nums">
                {activeAlerts.length}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2.5 w-[330px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl">
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
                <div>
                  <h3 className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                    Active Safety Alerts
                  </h3>
                  <p className="text-[11.5px] text-[var(--text-muted)]">
                    {activeAlerts.length} pending attention
                  </p>
                </div>
                <button
                  onClick={() => {
                    setNotifOpen(false)
                    onNavigate('alerts')
                  }}
                  className="cursor-pointer text-[12px] font-medium text-teal-600 hover:text-teal-500 dark:text-teal-400"
                >
                  View all
                </button>
              </div>
              <div className="max-h-[300px] divide-y divide-[var(--border)] overflow-y-auto">
                {activeAlerts.length === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
                    <CheckCircle2 className="h-7 w-7 text-emerald-500" />
                    <p className="text-[13px] font-medium text-[var(--text-primary)]">
                      All clear! No active alerts.
                    </p>
                  </div>
                ) : (
                  activeAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="flex items-start gap-3 px-4 py-3 transition hover:bg-[var(--surface-subtle)]"
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          alert.severity === 'Critical'
                            ? 'bg-rose-500/12 text-rose-600 dark:text-rose-400'
                            : alert.severity === 'High'
                              ? 'bg-amber-500/12 text-amber-600 dark:text-amber-400'
                              : 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400'
                        }`}
                      >
                        <ShieldAlert className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                          {alert.title}
                        </p>
                        <p className="truncate text-[11.5px] text-[var(--text-muted)]">
                          {alert.subject} · {alert.time}
                        </p>
                        <button
                          onClick={() => onResolveAlert(alert.id)}
                          className="mt-1.5 cursor-pointer text-[11.5px] font-semibold text-teal-600 hover:underline dark:text-teal-400"
                        >
                          Mark resolved
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => {
              setProfileOpen((v) => !v)
              setNotifOpen(false)
            }}
            className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-transparent py-1 pl-1 pr-2 transition hover:border-[var(--border)] hover:bg-[var(--surface-subtle)]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-[13px] font-bold text-teal-300 ring-2 ring-teal-500/30">
              Y
            </div>
            <div className="hidden text-left leading-tight sm:block">
              <div className="text-[13px] font-semibold text-[var(--text-primary)]">Admin</div>
              <div className="text-[11px] text-[var(--text-muted)]">Super Admin</div>
            </div>
            <ChevronDown className="hidden h-4 w-4 text-[var(--text-muted)] sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2.5 w-52 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl">
              <button
                onClick={() => {
                  setProfileOpen(false)
                  onNavigate('settings')
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
              >
                <User className="h-4 w-4 text-[var(--text-muted)]" />
                Admin Profile
              </button>
              <button
                onClick={() => {
                  setProfileOpen(false)
                  onNavigate('settings')
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
              >
                <Settings className="h-4 w-4 text-[var(--text-muted)]" />
                Platform Settings
              </button>
              <div className="my-1 border-t border-[var(--border)]" />
              <button
                onClick={() => {
                  setProfileOpen(false)
                  onShowToast('Frontend demo mode — session stays active.', 'info')
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
