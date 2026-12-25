import React, { useState } from 'react'
import { MapPin, ShieldCheck, Radio, Battery, Navigation2 } from 'lucide-react'
import { LiveMap } from '../components/LiveMap'

export function LiveTrackingView({
  tags,
  selectedTagId,
  onSelectTag,
  onPingTag,
  darkMode,
}) {
  const [showGeofence, setShowGeofence] = useState(true)
  const activeTag = tags.find((t) => t.id === selectedTagId) || tags[0]

  return (
    <div className="animate-fade-up space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[23px] font-bold tracking-tight text-[var(--text-primary)]">
            Live Tracking
          </h1>
          <p className="text-[13.5px] text-[var(--text-muted)]">
            Real-time Meerut GPS telemetry across family tags, wearables, and vehicles.
          </p>
        </div>
        <button
          onClick={() => setShowGeofence((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-[12.5px] font-semibold transition ${
            showGeofence
              ? 'border-teal-500/40 bg-teal-500/12 text-teal-700 dark:text-teal-300'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          Geofence Ring: {showGeofence ? 'On' : 'Off'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Map */}
        <div className="panel-card p-3.5 xl:col-span-8">
          <LiveMap
            tags={tags}
            selectedTagId={selectedTagId}
            onSelectTag={onSelectTag}
            heightClass="h-[460px] lg:h-[520px]"
            showGeofence={showGeofence}
            darkMode={darkMode}
          />
          {activeTag && (
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
                  <Navigation2 className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[13.5px] font-bold text-[var(--text-primary)]">
                    {activeTag.owner} — {activeTag.label}
                  </p>
                  <p className="text-[12px] text-[var(--text-muted)]">
                    {activeTag.location} · Last ping {activeTag.lastPing}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] tabular-nums">
                  <Battery className="h-3.5 w-3.5 text-teal-500" />
                  {activeTag.battery}%
                </span>
                <button
                  onClick={() => onPingTag(activeTag)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-[12.5px] font-semibold text-white hover:bg-teal-500"
                >
                  <Radio className="h-3.5 w-3.5" />
                  Ping Device
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Side List of Active Tags */}
        <div className="panel-card flex flex-col p-4 xl:col-span-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-[var(--text-primary)]">
              Tracked Devices
            </h2>
            <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              {tags.filter((t) => t.status !== 'Offline').length} live
            </span>
          </div>
          <div className="space-y-2 overflow-y-auto pr-0.5">
            {tags.map((tag) => {
              const selected = activeTag?.id === tag.id
              return (
                <button
                  key={tag.id}
                  onClick={() => onSelectTag(tag.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-2 rounded-xl border p-3 text-left transition ${
                    selected
                      ? 'border-teal-500/50 bg-teal-500/8'
                      : 'border-transparent bg-[var(--surface-subtle)]/70 hover:border-[var(--border)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          tag.status === 'Offline'
                            ? 'bg-slate-400'
                            : tag.status === 'Low Battery'
                              ? 'bg-amber-500'
                              : tag.status === 'Moving'
                                ? 'bg-indigo-500'
                                : 'bg-emerald-500'
                        }`}
                      />
                      <span className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                        {tag.owner}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate pl-4 text-[11.5px] text-[var(--text-muted)]">
                      {tag.label} · #{tag.id}
                    </p>
                    <p className="mt-1 flex items-center gap-1 truncate pl-4 text-[11px] text-[var(--text-secondary)]">
                      <MapPin className="h-3 w-3 shrink-0 text-teal-500" />
                      {tag.location}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11.5px] font-semibold text-[var(--text-secondary)] tabular-nums">
                    {tag.battery}%
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
