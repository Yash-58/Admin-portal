import React, { useState } from 'react'
import {
  Users,
  Tag,
  ShieldCheck,
  ShieldAlert,
  MapPin,
  ArrowRight,
  UserPlus,
  Bell,
  BarChart2,
  Zap,
  Clock,
  CheckCircle2,
  Smartphone,
  Navigation,
  TrendingUp,
  TrendingDown,
  PieChart as PieIcon,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { ANALYTICS_BY_RANGE } from '../data/mockData'
import { LiveMap } from '../components/LiveMap'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-sm">
      <p className="mb-1.5 text-[12px] font-bold text-[var(--text-primary)]">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4 text-[12px]">
            <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-semibold text-[var(--text-primary)] tabular-nums">
              {entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DashboardView({
  users,
  tags,
  alerts,
  activities,
  selectedTagId,
  onSelectTag,
  onNavigate,
  onOpenTrackModal,
  onOpenSendAlertModal,
  darkMode,
}) {
  const [range, setRange] = useState('7d')
  const [visibleSeries, setVisibleSeries] = useState({
    users: true,
    tags: true,
    alerts: true,
  })

  const chartData = ANALYTICS_BY_RANGE[range]
  const activeAlertsCount = alerts.filter((a) => a.status === 'Active').length
  const totalAlertsDisplay = 24 + activeAlertsCount
  const topUsers = [...users].sort((a, b) => b.tagsCount - a.tagsCount).slice(0, 3)

  const kpis = [
    {
      label: 'Total Users',
      value: (5241 + users.length).toLocaleString(),
      trend: '+12%',
      positive: true,
      icon: Users,
      bgIcon: Users,
      accent: 'from-teal-500 to-emerald-500',
      softBg: 'bg-teal-500/10 dark:bg-teal-500/15',
      textAccent: 'text-teal-600 dark:text-teal-400',
      watermark: 'text-teal-500/10 dark:text-teal-400/10',
      borderHover: 'hover:border-teal-500/40',
    },
    {
      label: 'Active Tags',
      value: '4,892',
      trend: '+10%',
      positive: true,
      icon: Tag,
      bgIcon: Tag,
      accent: 'from-indigo-500 to-violet-500',
      softBg: 'bg-indigo-500/10 dark:bg-indigo-500/15',
      textAccent: 'text-indigo-600 dark:text-indigo-400',
      watermark: 'text-indigo-500/10 dark:text-indigo-400/10',
      borderHover: 'hover:border-indigo-500/40',
    },
    {
      label: 'Safety Alerts',
      value: String(totalAlertsDisplay),
      trend: '-8%',
      positive: false,
      icon: ShieldCheck,
      bgIcon: Bell,
      accent: 'from-emerald-500 to-teal-600',
      softBg: 'bg-rose-500/10 dark:bg-rose-500/15',
      textAccent: 'text-rose-600 dark:text-rose-400',
      watermark: 'text-rose-500/10 dark:text-rose-400/10',
      borderHover: 'hover:border-rose-500/40',
      noteGood: true,
    },
    {
      label: 'Live Tracking',
      value: '2,341',
      trend: '+15%',
      positive: true,
      icon: MapPin,
      bgIcon: Navigation,
      accent: 'from-amber-500 to-orange-500',
      softBg: 'bg-amber-500/10 dark:bg-amber-500/15',
      textAccent: 'text-amber-600 dark:text-amber-400',
      watermark: 'text-amber-500/10 dark:text-amber-400/10',
      borderHover: 'hover:border-amber-500/40',
    },
  ]

  const uptimeData = [
    { name: 'Online Services', value: 98.7, color: '#0d9488' },
    { name: 'Offline Services', value: 1.3, color: '#4f46e5' },
  ]

  const toggleSeries = (key) => {
    setVisibleSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      if (!next.users && !next.tags && !next.alerts) return prev
      return next
    })
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'user':
        return { Icon: UserPlus, cls: 'bg-teal-500/12 text-teal-600 dark:text-teal-400', dot: 'bg-teal-500' }
      case 'tag':
        return { Icon: Tag, cls: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400', dot: 'bg-indigo-500' }
      case 'resolved':
        return { Icon: CheckCircle2, cls: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400', dot: 'bg-emerald-500' }
      case 'device':
        return { Icon: Smartphone, cls: 'bg-amber-500/12 text-amber-600 dark:text-amber-400', dot: 'bg-amber-500' }
      case 'alert':
        return { Icon: ShieldAlert, cls: 'bg-rose-500/12 text-rose-600 dark:text-rose-400', dot: 'bg-rose-500' }
      default:
        return { Icon: MapPin, cls: 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-400', dot: 'bg-cyan-500' }
    }
  }

  return (
    <div className="animate-fade-up space-y-5">
      {/* Greeting */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-[24px] font-bold tracking-tight text-[var(--text-primary)] sm:text-[26px]">
            Welcome Back, Admin!
          </h1>
          <p className="mt-0.5 text-[13.5px] text-[var(--text-muted)]">
            Here&apos;s what&apos;s happening with your RakshTag platform today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--text-muted)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>Live telemetry synced</span>
        </div>
      </div>

      {/* KPI Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon
          const Watermark = kpi.bgIcon
          return (
            <div
              key={kpi.label}
              className={`panel-card group relative overflow-hidden p-4.5 transition-all duration-200 ${kpi.borderHover}`}
            >
              <Watermark
                className={`pointer-events-none absolute -bottom-2 -right-2 h-20 w-20 transition-transform duration-300 group-hover:scale-110 ${kpi.watermark}`}
                strokeWidth={1.4}
              />
              <div className="relative flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ${kpi.accent}`}
                >
                  <Icon className="h-6 w-6" strokeWidth={2.1} />
                </div>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-medium text-[var(--text-muted)]">
                    {kpi.label}
                  </p>
                  <div className="mt-0.5 flex items-baseline gap-2.5">
                    <span className="font-display text-[25px] font-bold leading-none text-[var(--text-primary)] tabular-nums">
                      {kpi.value}
                    </span>
                    <span
                      className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                        kpi.noteGood
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : kpi.positive
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {kpi.positive ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {kpi.trend}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* Middle Row: Map + Platform Analytics + Quick Actions */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[1.4fr_1.28fr_0.78fr]">
        {/* Live Tracking Map Card */}
        <div className="panel-card flex flex-col p-4.5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
              <h2 className="font-display text-[15.5px] font-bold text-[var(--text-primary)]">
                Live Tracking
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Live
              </span>
            </div>
            <button
              onClick={() => onNavigate('tracking')}
              className="flex cursor-pointer items-center gap-1 text-[12.5px] font-semibold text-teal-600 transition hover:text-teal-500 dark:text-teal-400"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <LiveMap
            tags={tags}
            selectedTagId={selectedTagId}
            onSelectTag={onSelectTag}
            heightClass="h-[272px] flex-1"
            darkMode={darkMode}
          />
        </div>

        {/* Platform Analytics Chart Card */}
        <div className="panel-card flex flex-col p-4.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/12 text-teal-600 dark:text-teal-400">
                <BarChart2 className="h-4 w-4" />
              </span>
              <h2 className="font-display text-[15.5px] font-bold text-[var(--text-primary)]">
                Platform Analytics
              </h2>
            </div>
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] focus:border-teal-500 focus:outline-none"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>

          {/* Interactive Legend */}
          <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
            {[
              { key: 'users', label: 'Users', color: '#0d9488' },
              { key: 'tags', label: 'Active Tags', color: '#4f46e5' },
              { key: 'alerts', label: 'Alerts', color: '#f59e0b' },
            ].map((s) => (
              <button
                key={s.key}
                onClick={() => toggleSeries(s.key)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition ${
                  visibleSeries[s.key]
                    ? 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
                    : 'opacity-40 line-through'
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                {s.label}
              </button>
            ))}
          </div>

          <div className="h-[228px] w-full flex-1 min-h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="gradTags" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="gradAlerts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={darkMode ? '#1e2b42' : '#e2e8f0'}
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: darkMode ? '#8fa0b8' : '#64748b', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}K`}
                  tick={{ fill: darkMode ? '#8fa0b8' : '#64748b', fontSize: 11.5 }}
                />
                <Tooltip content={<CustomTooltip />} />
                {visibleSeries.users && (
                  <Area
                    type="monotone"
                    dataKey="users"
                    name="Users"
                    stroke="#0d9488"
                    strokeWidth={2.5}
                    fill="url(#gradUsers)"
                    dot={{ r: 3.5, fill: '#0d9488', strokeWidth: 0 }}
                    activeDot={{ r: 5.5 }}
                  />
                )}
                {visibleSeries.tags && (
                  <Area
                    type="monotone"
                    dataKey="tags"
                    name="Active Tags"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    fill="url(#gradTags)"
                    dot={{ r: 3.5, fill: '#4f46e5', strokeWidth: 0 }}
                    activeDot={{ r: 5.5 }}
                  />
                )}
                {visibleSeries.alerts && (
                  <Area
                    type="monotone"
                    dataKey="alerts"
                    name="Alerts"
                    stroke="#f59e0b"
                    strokeWidth={2.5}
                    fill="url(#gradAlerts)"
                    dot={{ r: 3.5, fill: '#f59e0b', strokeWidth: 0 }}
                    activeDot={{ r: 5.5 }}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="panel-card flex flex-col justify-between p-4.5 lg:col-span-2 xl:col-span-1">
          <div>
            <div className="mb-3.5 flex items-center gap-2">
              <Zap className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400" />
              <h2 className="font-display text-[15.5px] font-bold text-[var(--text-primary)]">
                Quick Actions
              </h2>
            </div>

            <div className="space-y-2.5">
              <button
                onClick={onOpenTrackModal}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-3 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(13,148,136,0.6)] transition hover:from-teal-500 hover:to-emerald-500"
              >
                <MapPin className="h-4 w-4" />
                Track a Tag
              </button>
              <button
                onClick={() => onNavigate('users')}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-teal-500/40 hover:text-teal-600 dark:hover:text-teal-400"
              >
                <UserPlus className="h-4 w-4" />
                Manage Users
              </button>
              <button
                onClick={onOpenSendAlertModal}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-rose-500/40 hover:text-rose-600 dark:hover:text-rose-400"
              >
                <Bell className="h-4 w-4" />
                Send Alert
              </button>
              <button
                onClick={() => onNavigate('reports')}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <BarChart2 className="h-4 w-4" />
                View Reports
              </button>
            </div>
          </div>

          {/* Trust / Brand Promo Card */}
          <div className="relative mt-4 overflow-hidden rounded-xl border border-teal-500/20 bg-gradient-to-br from-teal-500/10 via-cyan-500/8 to-indigo-500/10 p-3.5">
            <div className="relative z-10 pr-7">
              <p className="text-[12px] font-bold leading-snug text-[var(--text-primary)]">
                Keeping your loved ones safe
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-teal-700 dark:text-teal-300">
                with RakshTag
              </p>
            </div>
            <ShieldCheck
              className="absolute -bottom-2 -right-2 h-14 w-14 text-teal-500/80"
              strokeWidth={1.6}
            />
          </div>
        </div>
      </section>

      {/* Bottom Row: Recent Activities + Top Users + System Overview */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Recent Activities */}
        <div className="panel-card p-4.5 lg:col-span-5">
          <div className="mb-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/12 text-teal-600 dark:text-teal-400">
                <Clock className="h-4 w-4" />
              </span>
              <h2 className="font-display text-[15.5px] font-bold text-[var(--text-primary)]">
                Recent Activities
              </h2>
            </div>
            <button
              onClick={() => onNavigate('alerts')}
              className="flex cursor-pointer items-center gap-1 text-[12.5px] font-semibold text-teal-600 hover:text-teal-500 dark:text-teal-400"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="relative space-y-3 pl-5">
            <span className="absolute bottom-3 left-[6.5px] top-3 w-px bg-[var(--border)]" />
            {activities.slice(0, 5).map((act) => {
              const { Icon, cls, dot } = getActivityIcon(act.type)
              return (
                <div key={act.id} className="relative flex items-center justify-between gap-3">
                  <span
                    className={`absolute -left-[18px] h-2.5 w-2.5 rounded-full ring-4 ring-[var(--surface)] ${dot}`}
                  />
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cls}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="truncate text-[13px] font-medium text-[var(--text-primary)]">
                      {act.title}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11.5px] text-[var(--text-muted)] tabular-nums">
                    {act.time}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top Users */}
        <div className="panel-card p-4.5 lg:col-span-4">
          <div className="mb-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/12 text-indigo-600 dark:text-indigo-400">
                <Users className="h-4 w-4" />
              </span>
              <h2 className="font-display text-[15.5px] font-bold text-[var(--text-primary)]">
                Top Users
              </h2>
            </div>
            <button
              onClick={() => onNavigate('users')}
              className="flex cursor-pointer items-center gap-1 text-[12.5px] font-semibold text-teal-600 hover:text-teal-500 dark:text-teal-400"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {topUsers.map((u, idx) => (
              <div
                key={u.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-transparent bg-[var(--surface-subtle)]/70 px-3 py-2.5 transition hover:border-[var(--border)]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="w-4 text-[13px] font-bold text-[var(--text-muted)] tabular-nums">
                    {idx + 1}
                  </span>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[12.5px] font-bold text-white shadow-sm ${u.avatarBg}`}
                  >
                    {u.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-[var(--text-primary)]">
                      {u.name}
                    </p>
                    <p className="truncate text-[11.5px] text-[var(--text-muted)] tabular-nums">
                      {u.phone}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-indigo-500/12 px-2.5 py-1 text-[11.5px] font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
                  {u.tagsCount} Tags
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Overview Donut */}
        <div className="panel-card flex flex-col p-4.5 lg:col-span-3">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
              <PieIcon className="h-4 w-4" />
            </span>
            <h2 className="font-display text-[15.5px] font-bold text-[var(--text-primary)]">
              System Overview
            </h2>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center gap-4 sm:flex-row lg:flex-col 2xl:flex-row">
            <div className="relative h-[138px] w-[138px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={uptimeData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    innerRadius={47}
                    outerRadius={62}
                    startAngle={90}
                    endAngle={-270}
                    stroke="none"
                  >
                    {uptimeData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-[21px] font-bold leading-none text-[var(--text-primary)] tabular-nums">
                  98.7%
                </span>
                <span className="mt-1 text-[11px] font-medium text-[var(--text-muted)]">
                  Uptime
                </span>
              </div>
            </div>

            <div className="space-y-3 text-[12.5px]">
              <div className="flex items-start gap-2">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-teal-600" />
                <div>
                  <p className="font-medium text-[var(--text-secondary)]">Online Services</p>
                  <p className="font-bold text-[var(--text-primary)] tabular-nums">98.7%</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-600" />
                <div>
                  <p className="font-medium text-[var(--text-secondary)]">Offline Services</p>
                  <p className="font-bold text-[var(--text-primary)] tabular-nums">1.3%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
