import React, { useState } from 'react'
import { ShieldAlert, CheckCircle2, MapPin, Plus, Clock } from 'lucide-react'

export function AlertsView({ alerts, onResolveAlert, onOpenSendAlert }) {
  const [filter, setFilter] = useState('All')

  const filtered = alerts.filter((a) => {
    if (filter === 'Active') return a.status === 'Active'
    if (filter === 'Resolved') return a.status === 'Resolved'
    return true
  })

  const sevStyle = (severity) => {
    if (severity === 'Critical') return 'bg-rose-500/12 text-rose-600 dark:text-rose-400 border-rose-500/20'
    if (severity === 'High') return 'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/20'
    if (severity === 'Medium') return 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 border-indigo-500/20'
    return 'bg-slate-500/12 text-slate-600 dark:text-slate-300 border-slate-500/20'
  }

  return (
    <div className="animate-fade-up space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[23px] font-bold tracking-tight text-[var(--text-primary)]">
            Safety Alerts
          </h1>
          <p className="text-[13.5px] text-[var(--text-muted)]">
            Review SOS triggers, geofence exits, and low-battery warnings in real time.
          </p>
        </div>
        <button
          onClick={onOpenSendAlert}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-rose-500"
        >
          <Plus className="h-4 w-4" />
          Send Broadcast Alert
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'Active', 'Resolved'].map((tab) => {
          const count =
            tab === 'All'
              ? alerts.length
              : alerts.filter((a) => a.status === tab).length
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition ${
                filter === tab
                  ? 'bg-teal-600 text-white'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10.5px] tabular-nums ${
                  filter === tab ? 'bg-white/20 text-white' : 'bg-[var(--surface-subtle)]'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Alert cards */}
      <div className="space-y-3">
        {filtered.map((alert) => (
          <div
            key={alert.id}
            className="panel-card flex flex-col justify-between gap-4 p-4.5 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3.5">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  alert.status === 'Resolved'
                    ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                    : alert.severity === 'Critical'
                      ? 'bg-rose-500/12 text-rose-600 dark:text-rose-400'
                      : 'bg-amber-500/12 text-amber-600 dark:text-amber-400'
                }`}
              >
                {alert.status === 'Resolved' ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <ShieldAlert className="h-5 w-5" />
                )}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[14.5px] font-bold text-[var(--text-primary)]">
                    {alert.title}
                  </h3>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${sevStyle(
                      alert.severity,
                    )}`}
                  >
                    {alert.severity}
                  </span>
                  {alert.status === 'Resolved' && (
                    <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400">
                      Resolved
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  {alert.description}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-[12px] text-[var(--text-muted)]">
                  <span>{alert.subject}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {alert.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {alert.time}
                  </span>
                </div>
              </div>
            </div>

            {alert.status === 'Active' && (
              <button
                onClick={() => onResolveAlert(alert.id)}
                className="shrink-0 cursor-pointer rounded-xl bg-teal-600 px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-teal-500"
              >
                Resolve Alert
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
