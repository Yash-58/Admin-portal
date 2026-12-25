import React, { useState, useRef } from 'react'
import { Car, Plus, Minus, Crosshair, User, Watch, Radio } from 'lucide-react'

export function LiveMap({
  tags,
  selectedTagId,
  onSelectTag,
  heightClass = 'h-[268px]',
  showGeofence = true,
  darkMode = false,
}) {
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const draggingRef = useRef(false)
  const startRef = useRef({ x: 0, y: 0 })

  const activeTag = tags.find((t) => t.id === selectedTagId) || tags[0]

  const handlePointerDown = (e) => {
    draggingRef.current = true
    startRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }
  }

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return
    const nextX = Math.max(-140, Math.min(140, e.clientX - startRef.current.x))
    const nextY = Math.max(-90, Math.min(90, e.clientY - startRef.current.y))
    setPan({ x: nextX, y: nextY })
  }

  const handlePointerUp = () => {
    draggingRef.current = false
  }

  const handleReset = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  const getMarkerIcon = (type) => {
    if (type === 'Vehicle') return Car
    if (type === 'Wearable') return Watch
    return User
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border)] select-none ${heightClass} ${
        darkMode ? 'bg-[#0e1726]' : 'bg-[#eef3f1]'
      }`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Pannable & Zoomable Vector Map of Meerut */}
      <div
        className="absolute inset-0 cursor-grab transition-transform duration-150 ease-out active:cursor-grabbing"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
        }}
      >
        <svg
          viewBox="0 0 800 420"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-label="Meerut Live Tracking Map"
        >
          {/* Base city blocks & subtle park zones */}
          <rect
            width="800"
            height="420"
            fill={darkMode ? '#111b2c' : '#eff3f2'}
          />

          {/* Green parks & university campus */}
          <path
            d="M40 40 L170 28 L195 110 L75 130 Z"
            fill={darkMode ? '#142b29' : '#d6ece2'}
          />
          <path
            d="M540 50 L680 35 L710 130 L560 140 Z"
            fill={darkMode ? '#142b29' : '#d6ece2'}
          />
          <path
            d="M110 270 L240 250 L260 350 L130 370 Z"
            fill={darkMode ? '#132726' : '#dcefe7'}
          />
          <path
            d="M450 285 L590 270 L620 385 L470 390 Z"
            fill={darkMode ? '#142b29' : '#d6ece2'}
          />
          <circle
            cx="370"
            cy="145"
            r="38"
            fill={darkMode ? '#142b29' : '#d6ece2'}
            opacity="0.85"
          />

          {/* Residential block outlines */}
          <g stroke={darkMode ? '#1a273d' : '#dfe7e4'} strokeWidth="1" fill="none">
            <path d="M0 70 H800 M0 130 H800 M0 190 H800 M0 250 H800 M0 310 H800 M0 370 H800" />
            <path d="M90 0 V420 M190 0 V420 M290 0 V420 M390 0 V420 M490 0 V420 M590 0 V420 M690 0 V420" />
          </g>

          {/* Canal / Waterway */}
          <path
            d="M0 330 Q 120 280, 210 295 T 430 220 T 680 140 T 800 100"
            fill="none"
            stroke={darkMode ? '#16354d' : '#bce0ea'}
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Minor urban roads */}
          <g
            stroke={darkMode ? '#22314a' : '#ffffff'}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          >
            <path d="M0 155 L260 120 L510 180 L800 120" />
            <path d="M130 0 L220 210 L180 420" />
            <path d="M470 0 L410 190 L520 420" />
            <path d="M620 0 L590 220 L740 420" />
            <path d="M0 245 L330 210 L620 265 L800 220" />
            <path d="M250 0 L350 185 L310 420" />
            <path d="M60 400 L390 215 L770 325" />
          </g>

          {/* Primary Highways (NH-58 / Delhi Rd / Garh Rd) */}
          <path
            d="M0 365 Q 200 290, 390 210 T 760 20"
            fill="none"
            stroke={darkMode ? '#334155' : '#cbd5e1'}
            strokeWidth="14"
          />
          <path
            d="M0 365 Q 200 290, 390 210 T 760 20"
            fill="none"
            stroke={darkMode ? '#3b4a5e' : '#f7dc92'}
            strokeWidth="8.5"
          />
          <path
            d="M270 0 Q 335 160, 415 260 T 595 420"
            fill="none"
            stroke={darkMode ? '#334155' : '#cbd5e1'}
            strokeWidth="12"
          />
          <path
            d="M270 0 Q 335 160, 415 260 T 595 420"
            fill="none"
            stroke={darkMode ? '#475569' : '#f8e6b4'}
            strokeWidth="7"
          />
          <path
            d="M0 198 Q 240 206, 420 225 T 800 278"
            fill="none"
            stroke={darkMode ? '#29384e' : '#ffffff'}
            strokeWidth="8"
          />

          {/* Subtle Highway Badges */}
          <g fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
            <rect
              x="128"
              y="293"
              width="38"
              height="16"
              rx="4"
              fill={darkMode ? '#1e293b' : '#ffffff'}
              stroke={darkMode ? '#334155' : '#cbd5e1'}
            />
            <text
              x="147"
              y="304.5"
              textAnchor="middle"
              fill={darkMode ? '#cbd5e1' : '#475569'}
            >
              NH-58
            </text>
          </g>

          {/* Subtle District Labels */}
          <g
            fontFamily="Inter, sans-serif"
            fontSize="11"
            fontWeight="600"
            fill={darkMode ? '#526580' : '#7b8b96'}
          >
            <text x="155" y="102">Modipuram</text>
            <text x="615" y="96">Pallavpuram</text>
            <text x="142" y="220">Cantt Area</text>
            <text x="548" y="340">Garh Road</text>
            <text x="455" y="155">Saket</text>
            <text x="360" y="365">Partapur</text>
          </g>

          {/* Prominent City Label */}
          <text
            x="295"
            y="294"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            fontSize="26"
            fontWeight="800"
            fill={darkMode ? '#e2e8f0' : '#1e293b'}
            opacity="0.92"
            letterSpacing="-0.5"
          >
            Meerut
          </text>
        </svg>

        {/* Device Markers */}
        {tags.map((tag) => {
          const isSelected = activeTag?.id === tag.id
          const Icon = getMarkerIcon(tag.type)
          const markerColor =
            tag.status === 'Offline'
              ? 'bg-slate-500'
              : tag.status === 'Low Battery'
                ? 'bg-amber-500'
                : tag.status === 'Moving'
                  ? 'bg-indigo-600'
                  : 'bg-teal-600'

          return (
            <div
              key={tag.id}
              style={{ left: `${tag.x}%`, top: `${tag.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              {/* Pulsing Geofence Ring around Selected Tag */}
              {isSelected && showGeofence && (
                <>
                  <span className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-500/35 bg-teal-500/10" />
                  <span className="animate-radar pointer-events-none absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/35" />
                </>
              )}

              {/* Floating Info Card (flips below when near top edge) */}
              {isSelected && (
                <div
                  className={`pointer-events-none absolute left-1/2 w-max max-w-[200px] -translate-x-1/2 rounded-xl border px-3 py-2 shadow-lg ${
                    tag.y < 38 ? 'top-full mt-3.5' : 'bottom-full mb-3.5'
                  } ${
                    darkMode
                      ? 'border-slate-700 bg-[#0f172a]/95 text-slate-100'
                      : 'border-slate-200/90 bg-white/95 text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12.5px] font-bold leading-tight">
                      {tag.owner}
                    </span>
                    <span className="text-[10px] font-medium text-teal-600 dark:text-teal-400">
                      #{tag.id}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                    <span
                      className={`inline-block h-1.5 w-1.5 rounded-full ${
                        tag.status === 'Offline'
                          ? 'bg-slate-400'
                          : tag.status === 'Low Battery'
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                      }`}
                    />
                    <span>
                      {tag.status} · {tag.lastPing}
                    </span>
                  </div>
                  <span
                    className={`absolute left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 ${
                      tag.y < 38
                        ? '-top-1.5 border-l border-t'
                        : '-bottom-1.5 border-b border-r'
                    } ${
                      darkMode
                        ? 'border-slate-700 bg-[#0f172a]'
                        : 'border-slate-200/90 bg-white'
                    }`}
                  />
                </div>
              )}

              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation()
                  onSelectTag(tag.id)
                }}
                className={`relative z-10 flex cursor-pointer items-center justify-center rounded-full border-2 border-white text-white shadow-lg transition-transform hover:scale-110 ${markerColor} ${
                  isSelected
                    ? 'h-10 w-10 ring-4 ring-teal-500/25'
                    : 'h-8 w-8'
                }`}
                title={`${tag.owner} — ${tag.label}`}
              >
                <Icon className={isSelected ? 'h-[18px] w-[18px]' : 'h-4 w-4'} />
              </button>
            </div>
          )
        })}
      </div>

      {/* Subtle Bottom-left Live Coordinate Chip */}
      <div
        className={`pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md ${
          darkMode
            ? 'border-slate-700/80 bg-slate-900/80 text-slate-300'
            : 'border-slate-200/80 bg-white/85 text-slate-600'
        }`}
      >
        <Radio className="h-3 w-3 text-teal-500" />
        <span>28.9845° N, 77.7064° E</span>
      </div>

      {/* Map Controls (+ / - / Recenter) */}
      <div className="absolute bottom-3 right-3 flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 shadow-md backdrop-blur-sm">
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.2).toFixed(2)))}
          className="flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--text-secondary)] transition hover:bg-[var(--surface-subtle)] hover:text-teal-600"
          aria-label="Zoom in"
        >
          <Plus className="h-4 w-4" />
        </button>
        <div className="h-px bg-[var(--border)]" />
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.2).toFixed(2)))}
          className="flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--text-secondary)] transition hover:bg-[var(--surface-subtle)] hover:text-teal-600"
          aria-label="Zoom out"
        >
          <Minus className="h-4 w-4" />
        </button>
        <div className="h-px bg-[var(--border)]" />
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={handleReset}
          className="flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--text-secondary)] transition hover:bg-[var(--surface-subtle)] hover:text-teal-600"
          title="Recenter Meerut"
          aria-label="Recenter map"
        >
          <Crosshair className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
