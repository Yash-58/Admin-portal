import React, { useState } from 'react'
import {
  UsersRound,
  ShieldCheck,
  AlertTriangle,
  Tags,
  MapPin,
  Download,
  FileText,
  Plug,
  CheckCircle2,
  Bell,
  Lock,
  Palette,
  Sun,
  Moon,
  Activity,
} from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { ALERT_BY_TYPE, DEVICE_BREAKDOWN, SYSTEM_SERVICES } from '../data/mockData'

export function FamilyGroupsView({ groups, onShowToast }) {
  return (
    <div className="animate-fade-up space-y-5">
      <div>
        <h1 className="font-display text-[23px] font-bold tracking-tight text-[var(--text-primary)]">
          Family Groups
        </h1>
        <p className="text-[13.5px] text-[var(--text-muted)]">
          Shared safety circles with configured home, school, and commute geofences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((grp) => (
          <div key={grp.id} className="panel-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:text-indigo-400">
                    <UsersRound className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-[var(--text-primary)]">{grp.name}</h3>
                    <p className="text-[12px] text-[var(--text-muted)]">Admin: {grp.admin}</p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    grp.status === 'Protected'
                      ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                      : 'bg-amber-500/12 text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {grp.status === 'Protected' ? (
                    <ShieldCheck className="h-3 w-3" />
                  ) : (
                    <AlertTriangle className="h-3 w-3" />
                  )}
                  {grp.status}
                </span>
              </div>

              <div className="mt-4 flex items-center -space-x-2">
                {grp.initials.map((ini, i) => (
                  <span
                    key={ini}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--surface)] text-[10.5px] font-bold text-white ${
                      ['bg-teal-600', 'bg-indigo-600', 'bg-amber-500', 'bg-rose-500'][i % 4]
                    }`}
                  >
                    {ini}
                  </span>
                ))}
                {grp.members > grp.initials.length && (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--surface)] bg-[var(--surface-subtle)] text-[10.5px] font-bold text-[var(--text-secondary)]">
                    +{grp.members - grp.initials.length}
                  </span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[var(--surface-subtle)] p-3 text-center">
                <div>
                  <p className="text-[15px] font-bold text-[var(--text-primary)] tabular-nums">
                    {grp.members}
                  </p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">Members</p>
                </div>
                <div>
                  <p className="text-[15px] font-bold text-[var(--text-primary)] tabular-nums">
                    {grp.activeTags}
                  </p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">Tags</p>
                </div>
                <div>
                  <p className="text-[15px] font-bold text-[var(--text-primary)] tabular-nums">
                    {grp.safeZones}
                  </p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">Safe Zones</p>
                </div>
              </div>

              <p className="mt-3 text-[12px] text-[var(--text-secondary)]">{grp.lastEvent}</p>
            </div>

            <button
              onClick={() => onShowToast(`Opened ${grp.name} circle overview`, 'info')}
              className="mt-4 w-full cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] py-2 text-[12.5px] font-semibold text-[var(--text-primary)] transition hover:border-teal-500/40 hover:text-teal-600 dark:hover:text-teal-400"
            >
              View Group Details
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AnalyticsView({ darkMode }) {
  return (
    <div className="animate-fade-up space-y-5">
      <div>
        <h1 className="font-display text-[23px] font-bold tracking-tight text-[var(--text-primary)]">
          Analytics
        </h1>
        <p className="text-[13.5px] text-[var(--text-muted)]">
          Safety response velocity, device fleet mix, and live service telemetry.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Avg Alert Response', value: '48s', delta: '-14% faster', icon: Activity },
          { label: 'Active Geofences', value: '1,294', delta: '+18% MoM', icon: MapPin },
          { label: 'Fleet Connectivity', value: '98.7%', delta: '+0.4% SLA', icon: Tags },
          { label: 'Verified Resolutions', value: '99.2%', delta: 'Industry top', icon: ShieldCheck },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="panel-card p-4.5">
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-medium text-[var(--text-muted)]">
                  {stat.label}
                </span>
                <Icon className="h-4.5 w-4.5 text-teal-500" />
              </div>
              <p className="mt-2 font-display text-[26px] font-bold text-[var(--text-primary)] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11.5px] font-semibold text-emerald-600 dark:text-emerald-400">
                {stat.delta}
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="panel-card p-5 lg:col-span-7">
          <h2 className="mb-4 font-display text-[15.5px] font-bold text-[var(--text-primary)]">
            Alerts Triggered vs Resolved
          </h2>
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ALERT_BY_TYPE} margin={{ top: 5, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={darkMode ? '#1e2b42' : '#e2e8f0'}
                />
                <XAxis
                  dataKey="type"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: darkMode ? '#8fa0b8' : '#64748b', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: darkMode ? '#8fa0b8' : '#64748b', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#101726' : '#ffffff',
                    borderColor: darkMode ? '#1e2b42' : '#e2e8f0',
                    borderRadius: 12,
                  }}
                />
                <Bar dataKey="count" name="Triggered" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="resolved" name="Resolved" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel-card flex flex-col p-5 lg:col-span-5">
          <h2 className="mb-3 font-display text-[15.5px] font-bold text-[var(--text-primary)]">
            Hardware Mix
          </h2>
          <div className="flex flex-1 flex-col items-center justify-center gap-4 sm:flex-row">
            <div className="h-[190px] w-[190px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DEVICE_BREAKDOWN}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {DEVICE_BREAKDOWN.map((d) => (
                      <Cell key={d.name} fill={d.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2.5 text-[12.5px]">
              {DEVICE_BREAKDOWN.map((d) => (
                <div key={d.name} className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: d.color }}
                    />
                    {d.name}
                  </span>
                  <span className="font-bold text-[var(--text-primary)] tabular-nums">
                    {d.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services Table */}
      <div className="panel-card p-5">
        <h2 className="mb-3 font-display text-[15.5px] font-bold text-[var(--text-primary)]">
          Platform Service Health
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          {SYSTEM_SERVICES.map((svc) => (
            <div
              key={svc.name}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">
                  {svc.name}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    svc.status === 'Online' ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
              </div>
              <div className="mt-2.5 flex items-baseline justify-between text-[12px]">
                <span className="font-bold text-[var(--text-primary)] tabular-nums">
                  {svc.uptime}
                </span>
                <span className="text-[var(--text-muted)] tabular-nums">{svc.latency}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ReportsView({ reports, onShowToast }) {
  const handleDownload = (report) => {
    const content = `Report ID,Name,Category,Period,Status\n${report.id},"${report.name}",${report.category},"${report.period}",${report.status}\n`
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${report.id.toLowerCase()}.csv`
    a.click()
    URL.revokeObjectURL(url)
    onShowToast(`Downloaded ${report.name} (${report.format})`)
  }

  return (
    <div className="animate-fade-up space-y-5">
      <div>
        <h1 className="font-display text-[23px] font-bold tracking-tight text-[var(--text-primary)]">
          Reports
        </h1>
        <p className="text-[13.5px] text-[var(--text-muted)]">
          Download audit logs, fleet health exports, and weekly family safety digests.
        </p>
      </div>

      <div className="panel-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-[13px]">
            <thead className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11.5px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <tr>
                <th className="px-5 py-3.5">Report</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Period</th>
                <th className="px-5 py-3.5">Format</th>
                <th className="px-5 py-3.5">Size</th>
                <th className="px-5 py-3.5 text-right">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {reports.map((r) => (
                <tr key={r.id} className="transition hover:bg-[var(--surface-subtle)]/60">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/12 text-teal-600 dark:text-teal-400">
                        <FileText className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">{r.name}</p>
                        <p className="text-[11.5px] text-[var(--text-muted)]">
                          {r.id} · By {r.generatedBy}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-indigo-500/12 px-2.5 py-0.5 text-[11.5px] font-semibold text-indigo-700 dark:text-indigo-300">
                      {r.category}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{r.period}</td>
                  <td className="px-5 py-3.5 font-medium text-[var(--text-secondary)]">{r.format}</td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)] tabular-nums">{r.size}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => handleDownload(r)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-teal-600 px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-teal-500"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export function IntegrationsView({ integrations, onToggleIntegration }) {
  return (
    <div className="animate-fade-up space-y-5">
      <div>
        <h1 className="font-display text-[23px] font-bold tracking-tight text-[var(--text-primary)]">
          Integrations
        </h1>
        <p className="text-[13.5px] text-[var(--text-muted)]">
          Connect SMS, WhatsApp, push notifications, mapping tiles, and emergency dispatch hooks.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {integrations.map((intg) => (
          <div key={intg.id} className="panel-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      intg.connected
                        ? 'bg-teal-500/12 text-teal-600 dark:text-teal-400'
                        : 'bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    <Plug className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-bold text-[var(--text-primary)]">
                      {intg.name}
                    </h3>
                    <p className="text-[11.5px] text-[var(--text-muted)]">{intg.category}</p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                    intg.connected
                      ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                      : 'bg-slate-500/12 text-[var(--text-muted)]'
                  }`}
                >
                  {intg.connected ? 'Connected' : 'Paused'}
                </span>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                {intg.description}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3.5">
              <span className="text-[11.5px] text-[var(--text-muted)] tabular-nums">
                Latency: <strong className="text-[var(--text-primary)]">{intg.latency}</strong>
              </span>
              <button
                onClick={() => onToggleIntegration(intg.id)}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-[12px] font-semibold transition ${
                  intg.connected
                    ? 'border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:border-rose-500/40 hover:text-rose-600'
                    : 'bg-teal-600 text-white hover:bg-teal-500'
                }`}
              >
                {intg.connected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SettingsView({ darkMode, onToggleTheme, onShowToast }) {
  const [sosEmail, setSosEmail] = useState(true)
  const [smsFallback, setSmsFallback] = useState(true)
  const [autoGeofence, setAutoGeofence] = useState(true)
  const [twoFactor, setTwoFactor] = useState(true)

  const Toggle = ({ enabled, onChange }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition ${
        enabled ? 'bg-teal-600' : 'bg-slate-400/50'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )

  return (
    <div className="animate-fade-up space-y-5">
      <div>
        <h1 className="font-display text-[23px] font-bold tracking-tight text-[var(--text-primary)]">
          Settings
        </h1>
        <p className="text-[13.5px] text-[var(--text-muted)]">
          Configure appearance, alert routing, and security controls for your workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Appearance */}
        <div className="panel-card p-5">
          <div className="mb-4 flex items-center gap-2.5">
            <Palette className="h-5 w-5 text-teal-500" />
            <h2 className="font-display text-[15.5px] font-bold text-[var(--text-primary)]">
              Appearance &amp; Theme
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => darkMode && onToggleTheme()}
              className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-4 transition ${
                !darkMode
                  ? 'border-teal-500 bg-teal-500/8 text-teal-700'
                  : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              <Sun className="h-5 w-5" />
              <span className="text-[13px] font-semibold">Light Alabaster</span>
            </button>
            <button
              onClick={() => !darkMode && onToggleTheme()}
              className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-4 transition ${
                darkMode
                  ? 'border-teal-500 bg-teal-500/12 text-teal-300'
                  : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              <Moon className="h-5 w-5" />
              <span className="text-[13px] font-semibold">Midnight Slate</span>
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="panel-card p-5">
          <div className="mb-4 flex items-center gap-2.5">
            <Bell className="h-5 w-5 text-indigo-500" />
            <h2 className="font-display text-[15.5px] font-bold text-[var(--text-primary)]">
              Alert Preferences
            </h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-primary)]">
                  Critical SOS Email Digest
                </p>
                <p className="text-[12px] text-[var(--text-muted)]">
                  Immediate email copy for escalations.
                </p>
              </div>
              <Toggle enabled={sosEmail} onChange={() => setSosEmail((v) => !v)} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-primary)]">
                  Automatic SMS Fallback
                </p>
                <p className="text-[12px] text-[var(--text-muted)]">
                  Trigger SMS when push is undelivered after 30s.
                </p>
              </div>
              <Toggle enabled={smsFallback} onChange={() => setSmsFallback((v) => !v)} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-primary)]">
                  Auto-Acknowledge Safe Returns
                </p>
                <p className="text-[12px] text-[var(--text-muted)]">
                  Close geofence warnings once device re-enters zone.
                </p>
              </div>
              <Toggle enabled={autoGeofence} onChange={() => setAutoGeofence((v) => !v)} />
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="panel-card p-5 lg:col-span-2">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                <Lock className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-[15.5px] font-bold text-[var(--text-primary)]">
                  Super Admin Security
                </h2>
                <p className="text-[12.5px] text-[var(--text-muted)]">
                  Hardware-backed two-factor authentication is protecting this account.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Toggle enabled={twoFactor} onChange={() => setTwoFactor((v) => !v)} />
              <button
                onClick={() => onShowToast('Settings saved locally (demo mode).')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-[13px] font-semibold text-white hover:bg-teal-500"
              >
                <CheckCircle2 className="h-4 w-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
