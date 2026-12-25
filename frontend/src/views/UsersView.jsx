import React, { useState } from 'react'
import { Search, UserPlus, MapPin, ShieldCheck, Phone, Mail, MoreVertical } from 'lucide-react'

export function UsersView({ users, onOpenAddUser, onToggleUserStatus, onShowToast }) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = users.filter((u) => {
    const matchesQuery =
      !query.trim() ||
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.phone.toLowerCase().includes(query.toLowerCase()) ||
      u.city.toLowerCase().includes(query.toLowerCase()) ||
      u.family.toLowerCase().includes(query.toLowerCase())
    const matchesStatus = statusFilter === 'All' || u.status === statusFilter
    return matchesQuery && matchesStatus
  })

  return (
    <div className="animate-fade-up space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[23px] font-bold tracking-tight text-[var(--text-primary)]">
            Users
          </h1>
          <p className="text-[13.5px] text-[var(--text-muted)]">
            Manage RakshTag subscribers, family assignments, and device counts.
          </p>
        </div>
        <button
          onClick={onOpenAddUser}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-teal-500"
        >
          <UserPlus className="h-4 w-4" />
          Add User
        </button>
      </div>

      {/* Filters */}
      <div className="panel-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, phone, city, or family..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] py-2 pl-9 pr-3.5 text-[13px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          {['All', 'Active', 'Inactive'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition ${
                statusFilter === st
                  ? 'bg-teal-600 text-white'
                  : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="panel-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-[13px]">
            <thead className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11.5px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <tr>
                <th className="px-5 py-3.5">User</th>
                <th className="px-5 py-3.5">Contact</th>
                <th className="px-5 py-3.5">Family Group</th>
                <th className="px-5 py-3.5">City</th>
                <th className="px-5 py-3.5">Tags</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filtered.map((u) => (
                <tr key={u.id} className="transition hover:bg-[var(--surface-subtle)]/60">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[12px] font-bold text-white ${u.avatarBg}`}
                      >
                        {u.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">{u.name}</p>
                        <p className="text-[11.5px] text-[var(--text-muted)]">{u.id} · {u.lastActive}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="space-y-0.5 text-[12px] text-[var(--text-secondary)]">
                      <p className="flex items-center gap-1.5 tabular-nums">
                        <Phone className="h-3 w-3 text-[var(--text-muted)]" />
                        {u.phone}
                      </p>
                      <p className="flex items-center gap-1.5 text-[var(--text-muted)]">
                        <Mail className="h-3 w-3" />
                        {u.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-secondary)]">
                      <ShieldCheck className="h-3.5 w-3.5 text-teal-500" />
                      {u.family}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                      {u.city}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-indigo-500/12 px-2.5 py-1 text-[11.5px] font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
                      {u.tagsCount} Tags
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => onToggleUserStatus(u.id)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition ${
                        u.status === 'Active'
                          ? 'bg-emerald-500/12 text-emerald-600 hover:bg-emerald-500/20 dark:text-emerald-400'
                          : 'bg-slate-500/12 text-slate-600 hover:bg-slate-500/20 dark:text-slate-300'
                      }`}
                    >
                      {u.status}
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() =>
                        onShowToast(`Viewing profile details for ${u.name}`, 'info')
                      }
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
                      aria-label={`Actions for ${u.name}`}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-[var(--text-muted)]">
                    No users match your search filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
