import React, { useState, useRef, useEffect, useMemo } from 'react'

import { NavLink, useNavigate, Outlet, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import {
  LayoutDashboard, Search, MapPin,
  QrCode, Armchair, Phone,
  LogOut, X,
  Bus, PlusCircle
} from 'lucide-react'

// ---------------------------------------------------------------------------
// Primary nav items — single horizontal line on desktop/laptop
// ---------------------------------------------------------------------------
const primaryNavItems = [
  { to: '/student', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/student/find-bus', icon: Search, label: 'Bus' },
  { to: '/student/tracking', icon: MapPin, label: 'Tracking' },
  { to: '/student/my-pass', icon: QrCode, label: 'My Pass' },
  { to: '/student/book-seat', icon: Armchair, label: 'Book Seat' },
  { to: '/student/contacts', icon: Phone, label: 'Contacts' },
]

// ---------------------------------------------------------------------------
// Page label by path (for header titles / active styling only)
// ---------------------------------------------------------------------------
const PAGE_LABEL_BY_PATH = {
  '/student': 'Dashboard',
  '/student/find-bus': 'Bus',
  '/student/where-is-my-bus': 'Bus',
  '/student/tracking': 'Tracking',
  '/student/live-tracking': 'Tracking',
  '/student/my-pass': 'My Pass',
  '/student/book-seat': 'Book Seat',
  '/student/contacts': 'Contacts',
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function isActivePath(locationPath, target, end) {
  if (end) {
    return locationPath === target
  }
  return locationPath.startsWith(target)
}

// ---------------------------------------------------------------------------
// Top Nav links — single row: primary links only (no More button)
// ---------------------------------------------------------------------------
function TopNavLinks({ locationPath }) {
  return (
    <nav className="flex items-center gap-1 flex-1 justify-center">
      {primaryNavItems.map(({ to, icon: Icon, label }) => {
        const active = isActivePath(locationPath, to, to === '/student')
        return (
          <NavLink
            key={to}
            to={to}
            end={to === '/student'}
            className={({ isActive: _, isPending: __ }) =>
              `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                active
                  ? 'text-white bg-[#40A047] shadow-sm shadow-green-700/30'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`
            }
          >
            <Icon size={17} className="shrink-0" />
            <span className="hidden sm:inline">{label}</span>
            <span className="sm:hidden">
              {label === 'Bus' ? 'Bus' : label === 'Tracking' ? 'Track' : label === 'My Pass' ? 'Pass' : label === 'Book Seat' ? 'Book' : label === 'Contacts' ? 'Help' : label}
            </span>
          </NavLink>
        )
      })}
    </nav>
  )
}

// ---------------------------------------------------------------------------
// Avatar dropdown — Logout only
// ---------------------------------------------------------------------------
function AvatarDropdown({ onLogout }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const handleLogout = () => {
    setOpen(false)
    if (onLogout) onLogout()
    navigate('/login')
  }

  const initials = user?.avatarInitial || user?.name?.[0] || 'S'

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-8 h-8 bg-[#40A047] rounded-full flex items-center justify-center text-white text-sm font-bold transition-colors hover:bg-[#2d7a33]"
        aria-expanded={open}
      >
        {initials}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
          <div className="px-3.5 py-2 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-900 truncate">{user?.name || 'Student'}</p>
            <p className="text-xs text-gray-500 font-mono">{user?.rollNumber}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2.5 w-full px-3.5 py-2 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Desktop Top Nav bar
// ---------------------------------------------------------------------------
function TopNav({ locationPath, isPaid, onLogout }) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm flex-shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Left: logo + brand */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 bg-[#40A047] rounded-xl flex items-center justify-center shrink-0 shadow-sm">
              <Bus size={20} className="text-white" />
            </div>
            <div className="leading-tight">
              <p className="font-black text-gray-900 text-sm tracking-tight">HITAM TRANSPORT</p>
              <p className="text-[#40A047] text-[10px] font-semibold tracking-wider">TRANSPORT SYSTEM</p>
            </div>
          </div>

          {/* Center: nav links */}
          <nav className="flex items-center gap-1 mx-auto flex-shrink-0">
            <TopNavLinks locationPath={locationPath} />
          </nav>

          {/* Right: fee status + notification bell + avatar */}
          <div className="flex items-center gap-2 ml-2 flex-shrink-0">
            {isPaid ? (
              <span className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full border border-green-200 whitespace-nowrap">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Transport Fee: Paid
              </span>
            ) : (
              <span className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full border border-amber-200 whitespace-nowrap">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                Transport Fee: Pending
              </span>
            )}
            {/* Notification bell — visual indicator only; no /student/notifications route/page */}
            <button
              type="button"
              className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
              aria-label="Notifications"
            >
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
              <span className="text-lg" aria-hidden="true">🔔</span>
            </button>
            <AvatarDropdown onLogout={onLogout} />
          </div>
        </div>
      </div>
    </header>
  )
}

// ---------------------------------------------------------------------------
// Mobile bottom nav — only primary items (no More menu on the bottom bar)
// ---------------------------------------------------------------------------
function MobileBottomNav({ locationPath }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 block lg:hidden md:hidden">
      {/* safe-area */}
      <div className="pb-safe bottom-0" />
      <div className="flex items-center justify-around py-1 px-1">
        {primaryNavItems.map(({ to, icon: Icon, label }) => {
          const active = isActivePath(locationPath, to, to === '/student')
          return (
            <NavLink
              key={to}
              to={to}
              end={to === '/student'}
              className={({ isActive: _, isPending: __ }) =>
                `flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl transition-colors min-w-0 flex-1 ${
                  active
                    ? 'text-[#40A047]'
                    : 'text-gray-400 hover:text-gray-600'
                }`
              }
            >
              <Icon
                size={22}
                className={`transition-colors ${active ? 'text-[#40A047]' : 'text-gray-400'}`}
              />
              <span className="text-[10px] font-semibold truncate">{label}</span>
              {active && (
                <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#40A047] rounded-full" />
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}

// ---------------------------------------------------------------------------
// StudentLayout — responsive: top nav on desktop/laptop, bottom nav on
// mobile, no sidebar at any breakpoint.
// ---------------------------------------------------------------------------
export default function StudentLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const locationPath = useMemo(() => location.pathname, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isPaid = Boolean(user?.transportFeePaid || user?.isPaidStudent)
  const appStatus = String(user?.applicationStatus || (isPaid ? 'APPROVED' : 'NOT_SUBMITTED')).toUpperCase()
  const isApproved = Boolean(user?.isApplicationApproved && (isPaid || appStatus === 'APPROVED'))

  // CASE 1: Not submitted application
  if (!isPaid && (appStatus === 'NOT_SUBMITTED' || (!user?.hasSubmittedApplication && appStatus !== 'PENDING' && appStatus !== 'APPROVED' && appStatus !== 'REJECTED'))) {
    const allowedNotApplied = ['/student/apply', '/student/contacts']
    const isAllowed = allowedNotApplied.some(p => locationPath === p || locationPath.startsWith(p))
    if (!isAllowed) return <Navigate to="/student/apply" replace />

    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
        <TopNav locationPath={locationPath} isPaid={isPaid} onLogout={handleLogout} />
        <div className="bg-amber-50/80 border-b border-amber-200 px-4 py-2.5 text-center">
          <p className="text-xs font-medium text-amber-900 max-w-4xl mx-auto flex items-center justify-center gap-2">
            <span className="shrink-0">⚠</span>
            <span>Please complete and submit the official transport application form below to request bus routes and boarding points.</span>
          </p>
        </div>
        <nav className="bg-white border-b border-gray-200 px-4 py-2">
          <div className="max-w-6xl mx-auto flex items-center justify-center sm:justify-start gap-2 overflow-x-auto">
            <StyledLink to="/student/apply" label="Application Form" icon={<PlusCircle size={14} />} activePath={locationPath} />
            <StyledLink to="/student/contacts" label="Transport Contacts" icon={<Phone size={14} />} activePath={locationPath} />
          </div>
        </nav>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    )
  }

  // CASE 2 & 3: PENDING / REJECTED
  if (!isApproved) {
    const isPending = appStatus === 'PENDING' || appStatus === 'UNDER_REVIEW'
    const isRejected = appStatus === 'REJECTED'
    const allowedUnapproved = ['/student/contacts']
    const isAllowed = allowedUnapproved.some(p => locationPath === p || locationPath.startsWith(p))
    if (!isAllowed) return <Navigate to="/student/status" replace />

    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
        <HeaderBrand user={user} onLogout={handleLogout} statusColor={isRejected ? 'bg-red-600' : 'bg-amber-500'} statusText={isRejected ? 'Application Rejected' : 'Awaiting Admin Approval (PENDING)'} />
        <div className={`border-b px-4 py-2.5 text-center ${isRejected ? 'bg-red-50 border-red-200 text-red-900' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
          <p className="text-xs font-medium max-w-4xl mx-auto flex items-center justify-center gap-2">
            <span className={`shrink-0 ${isRejected ? 'text-red-600' : 'text-amber-600'}`}>⚠</span>
            <span>{isRejected ? 'Your transport application was rejected. Please check the reason below.' : 'Your application is awaiting admin approval. You will be able to search for buses after approval.'}</span>
          </p>
        </div>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    )
  }

  // CASE 4: Approved but unpaid
  if (!isPaid) {
    const allowedPrefixes = ['/student/find-bus', '/student/where-is-my-bus', '/student/bus-results', '/student/book-seat', '/student/status', '/student/contacts']
    const isAllowed = allowedPrefixes.some(p => locationPath === p || locationPath.startsWith(p))
    if (!isAllowed) return <Navigate to="/student/find-bus" replace />

    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
        <HeaderBrand user={user} onLogout={handleLogout} statusColor="bg-amber-500" statusText="Approved · Payment Required" />
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-center">
          <p className="text-xs font-medium text-amber-800 max-w-4xl mx-auto">
            👋 Welcome, <b>{user?.name}</b>! Complete your transport fee payment to unlock your digital bus pass, real-time live tracking, and full dashboard.
          </p>
        </div>
        <nav className="bg-white border-b border-gray-200 px-4 py-2">
          <div className="max-w-6xl mx-auto flex items-center overflow-x-auto gap-2">
            <StyledLink to="/student/find-bus" label="Where Is My Bus" icon={<Search size={14} />} activePath={locationPath} />
            <StyledLink to="/student/book-seat" label="Book Seat" icon={<Armchair size={14} />} activePath={locationPath} />
            <StyledLink to="/student/status" label="Application Status" icon={<PlusCircle size={14} />} activePath={locationPath} />
            <StyledLink to="/student/contacts" label="Contacts" icon={<Phone size={14} />} activePath={locationPath} />
          </div>
        </nav>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    )
  }

  // CASE 5: Full paid student — responsive layout
  if (locationPath === '/student/apply') {
    return <Navigate to="/student" replace />
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Top nav bar — desktop/laptop (and compact on tablet) */}
      <TopNav locationPath={locationPath} isPaid={isPaid} onLogout={handleLogout} />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {/* Bottom padding on mobile for fixed bottom nav */}
        <div className="p-4 sm:p-6 max-w-7xl mx-auto lg:pb-0 md:pb-0">
          <Outlet />
        </div>
      </main>

      {/* Mobile bottom nav */}
      <MobileBottomNav locationPath={locationPath} />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Small helpers preserved from the old layout
// ---------------------------------------------------------------------------
function StyledLink({ to, label, icon, activePath }) {
  const active = isActivePath(activePath, to, to === '/student')
  return (
    <NavLink
      to={to}
      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all"
      style={active ? { backgroundColor: '#40A047', color: '#ffffff', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' } : { color: '#4b5563' }}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  )
}

function HeaderBrand({ user, onLogout, statusColor, statusText }) {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${statusColor || 'bg-[#40A047]'}`}>
          <Bus size={22} className="text-white" />
        </div>
        <div>
          <p className="font-black text-gray-900 text-sm leading-tight tracking-tight">HITAM TRANSPORT</p>
          {statusText && (
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${statusColor === 'bg-red-600' ? 'text-red-700 bg-red-50 border-red-200' : statusColor === 'bg-amber-500' ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200'}`}>
                {statusText}
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:block text-right">
          <p className="text-xs font-bold text-gray-800">{user?.name}</p>
          <p className="text-[11px] font-mono text-gray-500">{user?.rollNumber}</p>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 border border-red-200 transition-all cursor-pointer"
        >
          <LogOut size={14} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  )
}
