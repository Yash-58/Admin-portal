import React, { useState } from 'react'
import {
  BatteryLow,
  BatteryCharging,
  Wifi,
  MapPin,
  Car,
  User,
  Watch,
  Radio,
  Search,
} from 'lucide-react'

export function TagsView({ tags, onLocateTag, onPingTag }) {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')

  const filtered = tags.filter((t) => {
    const matchesQ =
      !query.trim() ||
      t.id.toLowerCase().includes(query.toLowerCase()) ||
      t.label.toLowerCase().includes(query.toLowerCase()) ||
      t.owner.toLowerCase().includes(query.toLowerCase())
    const matchesType = typeFilter === 'All' || t.type === typeFilter
    return matchesQ && matchesType
  })

  const iconFor = (type) => {
    if (type === 'Vehicle') return Car
    if (type === 'Wearable') return Watch
    return User
  }

  const badgeFor = (status) => {
    if (status === 'Online') return 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
    if (status === 'Moving') return 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400'
    if (status === 'Low Battery') return 'bg-amber-500/12 text-amber-600 dark:text-amber-400'
    return 'bg-slate-500/15 text-slate-600 dark:text-slate-300'
  }

  return (
    <div className="animate-fade-up space-y-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-[23px] font-bold tracking-tight text-[var(--text-primary)]">
            Tags &amp; Devices
          </h1>
          <p className="text-[13.5px] text-[var(--text-muted)]">
            Monitor battery health, GPS signal strength, and send live pings to connected hardware.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--text-muted)]">
          <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 tabular-nums">
            Total Fleet: <strong className="text-[var(--text-primary)]">{tags.length} sampled</strong>
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="panel-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tag ID, owner, or label..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] py-2 pl-9 pr-3.5 text-[13px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Personal', 'Vehicle', 'Wearable'].map((tp) => (
            <button
              key={tp}
              onClick={() => setTypeFilter(tp)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition ${
                typeFilter === tp
                  ? 'bg-teal-600 text-white'
                  : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tp}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Devices */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((tag) => {
          const Icon = iconFor(tag.type)
          const lowBatt = tag.battery < 25
          return (
            <div key={tag.id} className="panel-card flex flex-col justify-between p-4.5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/12 text-teal-600 dark:text-teal-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-[14px] font-bold text-[var(--text-primary)]">
                          {tag.label}
                        </h3>
                      </div>
                      <p className="text-[12px] text-[var(--text-muted)]">
                        #{tag.id} · {tag.owner}
                      </p>
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeFor(tag.status)}`}>
                    {tag.status}
                  </span>
                </div>

                {/* Battery bar */}
                <div className="mt-4">
                  <div className="mb-1 flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5 text-[var(--text-muted)]">
                      {lowBatt ? (
                        <BatteryLow className="h-4 w-4 text-rose-500" />
                      ) : (
                        <BatteryCharging className="h-4 w-4 text-emerald-500" />
                      )}
                      Battery
                    </span>
                    <span
                      className={`font-semibold tabular-nums ${
                        lowBatt ? 'text-rose-500' : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {tag.battery}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                    <div
                      className={`h-full rounded-full transition-all ${
                        lowBatt
                          ? 'bg-rose-500'
                          : tag.battery < 65
                            ? 'bg-amber-500'
                            : 'bg-teal-500'
                      }`}
                      style={{ width: `${tag.battery}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3.5 space-y-1.5 text-[12px] text-[var(--text-secondary)]">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    <span className="truncate">{tag.location}</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Wifi className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                      Signal: <strong>{tag.signal}</strong>
                    </span>
                    <span className="text-[var(--text-muted)]">{tag.lastPing}</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-2 border-t border-[var(--border)] pt-3.5">
                <button
                  onClick={() => onLocateTag(tag.id)}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2 text-[12.5px] font-semibold text-white transition hover:bg-teal-500"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Locate
                </button>
                <button
                  onClick={() => onPingTag(tag)}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] py-2 text-[12.5px] font-semibold text-[var(--text-primary)] transition hover:border-teal-500/40"
                >
                  <Radio className="h-3.5 w-3.5 text-teal-500" />
                  Ping
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
