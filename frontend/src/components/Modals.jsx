import React, { useState, useEffect, useRef } from 'react'
import {
  Search,
  X,
  User,
  Tags,
  MapPin,
  ShieldAlert,
  Send,
  UserPlus,
  CheckCircle2,
  Info,
} from 'lucide-react'

function ModalBackdrop({ onClose, children, maxWidth = 'max-w-lg' }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className={`animate-fade-up w-full ${maxWidth} overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}

export function SearchModal({ open, onClose, users, tags, onSelectUser, onSelectTag }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [open])

  if (!open) return null

  const q = query.trim().toLowerCase()
  const matchedUsers = users
    .filter(
      (u) =>
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q),
    )
    .slice(0, 4)

  const matchedTags = tags
    .filter(
      (t) =>
        !q ||
        t.id.toLowerCase().includes(q) ||
        t.label.toLowerCase().includes(q) ||
        t.owner.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q),
    )
    .slice(0, 4)

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-xl">
      <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
        <Search className="h-5 w-5 text-teal-500" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search users, tag IDs (#RT-3847), or Meerut locations..."
          className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[380px] space-y-4 overflow-y-auto p-4">
        <div>
          <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Users
          </p>
          {matchedUsers.length === 0 ? (
            <p className="px-2 text-[13px] text-[var(--text-muted)]">No matching users.</p>
          ) : (
            <div className="space-y-1">
              {matchedUsers.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    onSelectUser(u)
                    onClose()
                  }}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left transition hover:bg-[var(--surface-subtle)]"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br text-[11px] font-bold text-white ${u.avatarBg}`}
                    >
                      {u.initials}
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold text-[var(--text-primary)]">
                        {u.name}
                      </span>
                      <span className="block text-[11.5px] text-[var(--text-muted)]">
                        {u.phone} · {u.city}
                      </span>
                    </span>
                  </span>
                  <User className="h-4 w-4 text-[var(--text-muted)]" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Tags & Live Locations
          </p>
          {matchedTags.length === 0 ? (
            <p className="px-2 text-[13px] text-[var(--text-muted)]">No matching tags.</p>
          ) : (
            <div className="space-y-1">
              {matchedTags.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    onSelectTag(t)
                    onClose()
                  }}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left transition hover:bg-[var(--surface-subtle)]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-500/12 text-teal-600 dark:text-teal-400">
                      <Tags className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold text-[var(--text-primary)]">
                        {t.id} · {t.label}
                      </span>
                      <span className="block text-[11.5px] text-[var(--text-muted)]">
                        {t.owner} · {t.location}
                      </span>
                    </span>
                  </span>
                  <MapPin className="h-4 w-4 text-teal-500" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </ModalBackdrop>
  )
}

export function TrackTagModal({ open, onClose, tags, onTrack }) {
  const [selected, setSelected] = useState(tags[0]?.id || '')

  if (!open) return null

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-md">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/12 text-teal-600 dark:text-teal-400">
            <MapPin className="h-4.5 w-4.5" />
          </span>
          <div>
            <h3 className="text-[15px] font-bold text-[var(--text-primary)]">Track a Tag</h3>
            <p className="text-[12px] text-[var(--text-muted)]">Jump straight to live GPS pin</p>
          </div>
        </div>
        <button onClick={onClose} className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-subtle)]">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <label className="mb-1.5 block text-[12.5px] font-medium text-[var(--text-secondary)]">
            Select Device / Tag
          </label>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13.5px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
          >
            {tags.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} — {t.owner} ({t.label})
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2.5 pt-1">
          <button
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-[var(--border)] px-4 py-2 text-[13px] font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onTrack(selected)
              onClose()
            }}
            className="cursor-pointer rounded-xl bg-teal-600 px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-teal-500"
          >
            Locate on Map
          </button>
        </div>
      </div>
    </ModalBackdrop>
  )
}

export function SendAlertModal({ open, onClose, groups, onSend }) {
  const [title, setTitle] = useState('')
  const [family, setFamily] = useState(groups[0]?.name || 'Sharma Family')
  const [severity, setSeverity] = useState('High')
  const [message, setMessage] = useState('')

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onSend({
      title: title.trim(),
      family,
      severity,
      description:
        message.trim() || 'Broadcast safety check-in sent by Super Admin.',
    })
    setTitle('')
    setMessage('')
    onClose()
  }

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-md">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/12 text-rose-600 dark:text-rose-400">
              <ShieldAlert className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="text-[15px] font-bold text-[var(--text-primary)]">Send Safety Alert</h3>
              <p className="text-[12px] text-[var(--text-muted)]">Dispatch instant notification</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-subtle)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-4 p-5">
          <div>
            <label className="mb-1.5 block text-[12.5px] font-medium text-[var(--text-secondary)]">
              Alert Title
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Weather Advisory — Heavy Fog in Meerut"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13.5px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-[var(--text-secondary)]">
                Target Group
              </label>
              <select
                value={family}
                onChange={(e) => setFamily(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2.5 text-[13px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
              >
                <option value="All Families">All Families</option>
                {groups.map((g) => (
                  <option key={g.id} value={g.name}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-[var(--text-secondary)]">
                Severity
              </label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2.5 text-[13px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-[12.5px] font-medium text-[var(--text-secondary)]">
              Message
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Provide helpful instructions for recipients..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13.5px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-[var(--border)] px-4 py-2 text-[13px] font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-rose-500"
            >
              <Send className="h-3.5 w-3.5" />
              Broadcast Alert
            </button>
          </div>
        </div>
      </form>
    </ModalBackdrop>
  )
}

export function AddUserModal({ open, onClose, onAdd }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('+91 ')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('Meerut')
  const [family, setFamily] = useState('Sharma Family')

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onAdd({
      name: name.trim(),
      phone: phone.trim() || '+91 98000 00000',
      email: email.trim() || `${name.trim().toLowerCase().replace(/\s+/g, '.')}@rakshtag.in`,
      city: city.trim() || 'Meerut',
      family,
    })
    setName('')
    setPhone('+91 ')
    setEmail('')
    onClose()
  }

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-md">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/12 text-teal-600 dark:text-teal-400">
              <UserPlus className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="text-[15px] font-bold text-[var(--text-primary)]">Add New User</h3>
              <p className="text-[12px] text-[var(--text-muted)]">Onboard member to RakshTag</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-subtle)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-3.5 p-5">
          <div>
            <label className="mb-1 block text-[12.5px] font-medium text-[var(--text-secondary)]">
              Full Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Kabir Mehta"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13.5px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-[12.5px] font-medium text-[var(--text-secondary)]">
                Phone
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13.5px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[12.5px] font-medium text-[var(--text-secondary)]">
                City
              </label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13.5px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-[12.5px] font-medium text-[var(--text-secondary)]">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="kabir@example.com"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13.5px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12.5px] font-medium text-[var(--text-secondary)]">
              Family Group
            </label>
            <select
              value={family}
              onChange={(e) => setFamily(e.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13.5px] text-[var(--text-primary)] focus:border-teal-500 focus:outline-none"
            >
              <option>Sharma Family</option>
              <option>Singh Family</option>
              <option>Verma Family</option>
              <option>Gupta Family</option>
              <option>Kapoor Family</option>
            </select>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-[var(--border)] px-4 py-2 text-[13px] font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-teal-600 px-4 py-2 text-[13px] font-semibold text-white hover:bg-teal-500"
            >
              Create User
            </button>
          </div>
        </div>
      </form>
    </ModalBackdrop>
  )
}

export function Toast({ toast, onDismiss }) {
  if (!toast) return null
  const Icon = toast.type === 'info' ? Info : CheckCircle2
  return (
    <div className="animate-fade-up fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-3 rounded-2xl border border-slate-700/80 bg-[#0b1220] px-4 py-3 text-[13px] font-medium text-white shadow-2xl">
      <Icon
        className={`h-4.5 w-4.5 shrink-0 ${
          toast.type === 'info' ? 'text-cyan-400' : 'text-emerald-400'
        }`}
      />
      <span>{toast.message}</span>
      <button onClick={onDismiss} className="ml-1 text-slate-400 hover:text-white">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
