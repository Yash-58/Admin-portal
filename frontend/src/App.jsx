import React, { useState, useEffect, useCallback } from 'react'
import {
  INITIAL_USERS,
  INITIAL_TAGS,
  INITIAL_ALERTS,
  INITIAL_ACTIVITIES,
  INITIAL_GROUPS,
  INITIAL_REPORTS,
  INITIAL_INTEGRATIONS,
} from './data/mockData'
import { Sidebar } from './components/Sidebar'
import { Topbar } from './components/Topbar'
import {
  SearchModal,
  TrackTagModal,
  SendAlertModal,
  AddUserModal,
  Toast,
} from './components/Modals'
import { DashboardView } from './views/DashboardView'
import { UsersView } from './views/UsersView'
import { TagsView } from './views/TagsView'
import { LiveTrackingView } from './views/LiveTrackingView'
import { AlertsView } from './views/AlertsView'
import {
  FamilyGroupsView,
  AnalyticsView,
  ReportsView,
  IntegrationsView,
  SettingsView,
} from './views/SecondaryViews'

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [users, setUsers] = useState(INITIAL_USERS)
  const [tags, setTags] = useState(INITIAL_TAGS)
  const [alerts, setAlerts] = useState(INITIAL_ALERTS)
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES)
  const [integrations, setIntegrations] = useState(INITIAL_INTEGRATIONS)
  const [selectedTagId, setSelectedTagId] = useState('RT-3847')

  const [searchOpen, setSearchOpen] = useState(false)
  const [trackModalOpen, setTrackModalOpen] = useState(false)
  const [sendAlertOpen, setSendAlertOpen] = useState(false)
  const [addUserOpen, setAddUserOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [darkMode])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((v) => !v)
      } else if (e.key === 'Escape') {
        setSearchOpen(false)
        setTrackModalOpen(false)
        setSendAlertOpen(false)
        setAddUserOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const activeAlertCount = alerts.filter((a) => a.status === 'Active').length

  const handleResolveAlert = (id) => {
    const target = alerts.find((a) => a.id === id)
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Resolved' } : a)),
    )
    if (target) {
      setActivities((prev) => [
        {
          id: `ACT-${Date.now()}`,
          type: 'resolved',
          title: `Safety alert resolved – ${target.family}`,
          time: 'Just now',
        },
        ...prev,
      ])
      showToast(`Resolved "${target.title}"`)
    }
  }

  const handleSendAlert = ({ title, family, severity, description }) => {
    const newAlert = {
      id: `ALT-${Math.floor(910 + Math.random() * 80)}`,
      title,
      subject: `Broadcast · ${family}`,
      family,
      location: 'Meerut Region',
      severity,
      status: 'Active',
      time: 'Just now',
      description,
    }
    setAlerts((prev) => [newAlert, ...prev])
    setActivities((prev) => [
      {
        id: `ACT-${Date.now()}`,
        type: 'alert',
        title: `Broadcast alert sent – ${title}`,
        time: 'Just now',
      },
      ...prev,
    ])
    showToast(`Safety alert sent to ${family}`)
  }

  const handleAddUser = ({ name, phone, email, city, family }) => {
    const parts = name.split(' ').filter(Boolean)
    const initials = parts
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join('')
    const newUser = {
      id: `USR-${1008 + users.length}`,
      name,
      initials: initials || 'NU',
      avatarBg: 'from-teal-500 to-cyan-600',
      phone,
      email,
      city,
      family,
      tagsCount: 1,
      status: 'Active',
      lastActive: 'Just now',
      joined: '25 Dec 2026',
    }
    setUsers((prev) => [newUser, ...prev])
    setActivities((prev) => [
      {
        id: `ACT-${Date.now()}`,
        type: 'user',
        title: `New user registered – ${name}`,
        time: 'Just now',
      },
      ...prev,
    ])
    showToast(`Added ${name} to ${family}`)
  }

  const handleToggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' }
          : u,
      ),
    )
    showToast('User status updated', 'info')
  }

  const handlePingTag = (tag) => {
    setTags((prev) =>
      prev.map((t) =>
        t.id === tag.id ? { ...t, lastPing: 'Just now' } : t,
      ),
    )
    showToast(`Live ping acknowledged by ${tag.id} (${tag.owner})`)
  }

  const handleLocateTag = (tagId) => {
    setSelectedTagId(tagId)
    setActiveTab('tracking')
  }

  const handleToggleIntegration = (id) => {
    setIntegrations((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              connected: !i.connected,
              latency: !i.connected ? '96ms' : '—',
            }
          : i,
      ),
    )
    showToast('Integration status updated', 'info')
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[var(--canvas)] text-[var(--text-primary)]">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        activeAlertCount={activeAlertCount}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((v) => !v)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar
          onOpenSearch={() => setSearchOpen(true)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          alerts={alerts}
          onNavigate={setActiveTab}
          onResolveAlert={handleResolveAlert}
          onShowToast={showToast}
        />

        <main className="flex-1 overflow-y-auto px-4 py-5 md:px-7 md:py-6">
          <div className="mx-auto max-w-[1440px]">
            {activeTab === 'dashboard' && (
              <DashboardView
                users={users}
                tags={tags}
                alerts={alerts}
                activities={activities}
                selectedTagId={selectedTagId}
                onSelectTag={setSelectedTagId}
                onNavigate={setActiveTab}
                onOpenTrackModal={() => setTrackModalOpen(true)}
                onOpenSendAlertModal={() => setSendAlertOpen(true)}
                darkMode={darkMode}
              />
            )}
            {activeTab === 'users' && (
              <UsersView
                users={users}
                onOpenAddUser={() => setAddUserOpen(true)}
                onToggleUserStatus={handleToggleUserStatus}
                onShowToast={showToast}
              />
            )}
            {activeTab === 'tags' && (
              <TagsView
                tags={tags}
                onLocateTag={handleLocateTag}
                onPingTag={handlePingTag}
              />
            )}
            {activeTab === 'tracking' && (
              <LiveTrackingView
                tags={tags}
                selectedTagId={selectedTagId}
                onSelectTag={setSelectedTagId}
                onPingTag={handlePingTag}
                darkMode={darkMode}
              />
            )}
            {activeTab === 'alerts' && (
              <AlertsView
                alerts={alerts}
                onResolveAlert={handleResolveAlert}
                onOpenSendAlert={() => setSendAlertOpen(true)}
              />
            )}
            {activeTab === 'groups' && (
              <FamilyGroupsView groups={INITIAL_GROUPS} onShowToast={showToast} />
            )}
            {activeTab === 'analytics' && <AnalyticsView darkMode={darkMode} />}
            {activeTab === 'reports' && (
              <ReportsView reports={INITIAL_REPORTS} onShowToast={showToast} />
            )}
            {activeTab === 'integrations' && (
              <IntegrationsView
                integrations={integrations}
                onToggleIntegration={handleToggleIntegration}
              />
            )}
            {activeTab === 'settings' && (
              <SettingsView
                darkMode={darkMode}
                onToggleTheme={() => setDarkMode((v) => !v)}
                onShowToast={showToast}
              />
            )}
          </div>
        </main>
      </div>

      {/* Global Interactive Modals */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        users={users}
        tags={tags}
        onSelectUser={(u) => {
          setActiveTab('users')
          showToast(`Selected ${u.name}`, 'info')
        }}
        onSelectTag={(t) => handleLocateTag(t.id)}
      />
      <TrackTagModal
        open={trackModalOpen}
        onClose={() => setTrackModalOpen(false)}
        tags={tags}
        onTrack={(id) => {
          handleLocateTag(id)
          showToast(`Centered map on ${id}`)
        }}
      />
      <SendAlertModal
        open={sendAlertOpen}
        onClose={() => setSendAlertOpen(false)}
        groups={INITIAL_GROUPS}
        onSend={handleSendAlert}
      />
      <AddUserModal
        open={addUserOpen}
        onClose={() => setAddUserOpen(false)}
        onAdd={handleAddUser}
      />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
