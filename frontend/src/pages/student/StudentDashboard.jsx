import React, { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../hooks/useAuth.js'
import { notificationService, bookingService, routeService } from '../../api/services.js'
import StatCard from '../../components/common/StatCard.jsx'
import { Bus, MapPin, Clock, Armchair, QrCode, Navigation, CreditCard, Bell, ChevronRight, CheckCircle, AlertCircle, Megaphone, Search } from '../../components/StudentIcons.jsx'
import { DrivingBus } from '../../components/AllPageLoaders.jsx'

export default function StudentDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState([])
  const [booking, setBooking] = useState(null)
  const [routes, setRoutes] = useState([])
  const [routeStops, setRouteStops] = useState([])
  const [loading, setLoading] = useState(true)

  const firstName = user?.name?.split(' ')[0] || 'Student'

  useEffect(() => {
    const isPaidStudent = Boolean(user?.transportFeePaid || user?.isPaidStudent)
    if (user?.role === 'STUDENT' && !isPaidStudent) {
      navigate('/student/find-bus', { replace: true })
      return
    }
    notificationService.getAll().then(r => setNotifications(r.data || [])).catch(() => {})
    bookingService.getMy().then(r => setBooking(r.data)).catch(() => {})
    routeService.getAll().then(r => setRoutes(r.data || [])).catch(() => {})
    setLoading(false)
  }, [user, navigate])

  // Determine active route ID dynamically from user or booking (no fake fallbacks)
  const activeRouteId = useMemo(() => {
    const rId = user?.assignedRouteId || booking?.routeId
    return (rId && String(rId).trim() !== '' && String(rId) !== '0') ? String(rId).trim() : ''
  }, [user, booking])

  // Match the authentic route object
  const route = useMemo(() => {
    if (!routes.length || !activeRouteId) return null
    return routes.find(r => String(r.id) === activeRouteId) || null
  }, [routes, activeRouteId])

  // Fetch stops for the active route to find exact stop time
  useEffect(() => {
    if (!activeRouteId) return
    routeService.getStops(activeRouteId)
      .then(r => setRouteStops(r.data?.stops || []))
      .catch(() => setRouteStops([]))
  }, [activeRouteId])

  const isEnrolled = Boolean(activeRouteId && (booking?.seatNumber > 0 || user?.boardingPoint || booking?.pickupPoint))

  const userBoardingPoint = user?.boardingPoint || booking?.pickupPoint || booking?.boardingPoint || (isEnrolled && route?.pickupPoint) || 'Not Enrolled'

  const matchedStop = useMemo(() => {
    if (!routeStops.length || !userBoardingPoint || userBoardingPoint === 'Not Enrolled') return null
    const cleanUserStop = userBoardingPoint.toLowerCase().trim()
    return routeStops.find(s => s.name?.toLowerCase().trim() === cleanUserStop) ||
           routeStops.find(s => s.name?.toLowerCase().includes(cleanUserStop) || cleanUserStop.includes(s.name?.toLowerCase())) || null
  }, [routeStops, userBoardingPoint])

  const scheduledTime = matchedStop?.stopTime || route?.reportingTime || (isEnrolled ? '07:00 AM' : '—')
  const assignedRouteNumber = isEnrolled ? `Route ${activeRouteId}` : 'Not Enrolled'
  const assignedBusNumber = user?.assignedBusNumber || booking?.busNumber || route?.busNumber || (isEnrolled ? `TS 09 UB ${1200 + parseInt(activeRouteId)}` : '—')
  const routeSubtitle = isEnrolled ? (route?.name ? (route.name.split(' - ')[1] || route.name) : `Route ${activeRouteId} Transit`) : 'No Route Assigned'

  const isPaid = isEnrolled && (
    (user?.feeBalance != null && user.feeBalance <= 0 && (user.feePaidAmount > 0 || user.transportFeePaid)) ||
    (user?.transportFeePaid) ||
    (booking?.paymentStatus === 'PAID')
  )
  const isPartial = isEnrolled && !isPaid && (
    (user?.feePaidAmount && user.feePaidAmount > 0) ||
    booking?.paymentStatus === 'PARTIAL' ||
    booking?.paymentStatus === 'PARTIALLY PAID'
  )

  const seatNumber = booking?.seatNumber != null ? booking.seatNumber : 0
  const seatDisplay = seatNumber > 0 ? `Seat ${seatNumber}` : (isEnrolled ? 'Waitlist' : 'No Seat')

  const quickActions = [
    { label: 'View My Pass', icon: QrCode, to: '/student/my-pass', color: 'bg-green-50', iconColor: 'text-[#40A047]' },
    { label: 'Live Tracking', icon: Navigation, to: '/student/tracking', color: 'bg-blue-50', iconColor: 'text-blue-600' },
    { label: 'Book Seat', icon: Armchair, to: '/student/book-seat', color: 'bg-purple-50', iconColor: 'text-purple-600' },
    { label: 'Payment', icon: CreditCard, to: '/student/payment', color: 'bg-orange-50', iconColor: 'text-orange-600' },
  ]

  const announcements = notifications.filter(n => ['ANNOUNCEMENT', 'DELAY', 'SYSTEM'].includes(n.type))
  const recentNotifs = notifications.slice(0, 3)
  const unreadCount = notifications.filter(n => !n.isRead).length

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center overflow-y-auto bg-[#F8FAFC]">
        <DrivingBus text="Loading your dashboard…" />
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5"
      data-testid="student-dashboard"
    >
      {/* Welcome */}
      <div className="hidden" data-testid="desktop-student-dashboard">{firstName}</div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Welcome, {firstName}! 👋</h1>
          <p className="text-sm text-gray-500 mt-0.5">Here's your transport overview.</p>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-full">{user?.rollNumber || '—'}</span>
            <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-full">{user?.year || '2nd Year'}</span>
            <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${isEnrolled ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
              {assignedRouteNumber}
            </span>
          </div>
        </div>
        {(() => {
          if (!isEnrolled) {
            return (
              <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full border bg-slate-50 text-slate-600 border-slate-200">
                <AlertCircle size={15} />
                Transport: Not Enrolled
              </span>
            )
          }
          const badge = isPaid
            ? { text: 'Transport Fee: Paid', cls: 'bg-green-50 text-green-700 border-green-200' }
            : isPartial
              ? { text: 'Transport Fee: Partially Paid', cls: 'bg-amber-50 text-amber-700 border-amber-200' }
              : { text: 'Transport Fee: Due', cls: 'bg-red-50 text-red-600 border-red-200' }
          return (
            <span className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full border ${badge.cls}`}>
              <CheckCircle size={15} />
              {badge.text}
            </span>
          )
        })()}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full">
        <StatCard
          title="ASSIGNED ROUTE"
          value={assignedRouteNumber}
          subtitle={routeSubtitle}
          icon={Bus}
        />
        <StatCard
          title="BUS NUMBER"
          value={assignedBusNumber}
          subtitle={isEnrolled ? 'Active Fleet Vehicle' : 'No Vehicle Assigned'}
          icon={Bus}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          title="BOARDING POINT"
          value={userBoardingPoint}
          subtitle={matchedStop ? `Stop #${matchedStop.stopOrder || ''}` : (isEnrolled ? userBoardingPoint : 'Not Registered')}
          icon={MapPin}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />
        <StatCard
          title="REPORTING TIME"
          value={scheduledTime}
          subtitle={isEnrolled ? 'Scheduled Pickup Time' : 'No Active Schedule'}
          icon={Clock}
          iconBg="bg-orange-50"
          iconColor="text-orange-600"
        />
      </div>

      {/* Where Is My Bus Quick Search Banner (Where Is My Train Concept) */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 rounded-2xl sm:rounded-3xl p-4 sm:p-5 text-white shadow-xl border border-slate-700/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="text-base sm:text-lg font-black tracking-wide text-white flex items-center gap-2">
              <Bus size={18} className="text-emerald-400" />
              Where is My Bus? — Route & Stop Discovery
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            Find buses across all 23 corridors from your stop to HITAM Campus with real-time live location.
          </p>
        </div>

        <button
          onClick={() => navigate('/student/find-bus')}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-black text-xs sm:text-sm shadow-lg shadow-green-700/30 flex items-center justify-center gap-2 transition-all shrink-0 active:scale-95"
        >
          <Search size={15} />
          <span>Find Buses & Live Track</span>
          <ChevronRight size={15} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 w-full">
        {/* Next Trip + Quick Actions */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-5 min-w-0">
          {/* Next trip card */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm w-full overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-gray-900">Next Trip</h2>
              <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${isEnrolled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                {isEnrolled ? 'On Time' : 'Not Active'}
              </span>
            </div>
            {isEnrolled ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="text-sm font-bold mt-0.5">Today</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Time</p>
                    <p className="text-sm font-bold mt-0.5">{scheduledTime}</p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-xs text-gray-500">Boarding Point</p>
                    <p className="text-sm font-bold mt-0.5 truncate">{userBoardingPoint}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-5">
                  <div>
                    <p className="text-xs text-gray-500">Seat</p>
                    <p className="text-sm font-bold mt-0.5 text-[#40A047] truncate">{seatDisplay}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Route</p>
                    <p className="text-sm font-bold mt-0.5 truncate">{assignedRouteNumber}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Pass</p>
                    <p className={`text-sm font-bold mt-0.5 truncate ${isPaid ? 'text-green-600' : isPartial ? 'text-amber-600' : 'text-red-500'}`}>
                      {isPaid ? 'Active' : isPartial ? 'Partially Paid' : 'Payment Due'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/student/book-seat')}
                  className="w-full py-2.5 bg-[#40A047] hover:bg-[#2d7a33] text-white text-sm font-bold rounded-xl transition-colors"
                >
                  View Bus & Seats
                </button>
              </>
            ) : (
              <div className="py-4 text-center">
                <p className="text-sm text-gray-600 mb-4">
                  You are registered in the HITAM Student Directory, but not currently enrolled in the college bus service.
                </p>
                <button
                  onClick={() => navigate('/student/book-seat')}
                  className="px-6 py-2.5 bg-[#40A047] hover:bg-[#2d7a33] text-white text-sm font-bold rounded-xl transition-colors shadow-md shadow-green-600/20"
                >
                  Book Seat & Choose Route
                </button>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-sm font-bold text-gray-900 mb-3">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {quickActions.map(({ label, icon: Icon, to, color, iconColor }) => (
                <motion.button
                  key={to}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => navigate(to)}
                  className="flex items-center gap-3 bg-white rounded-xl p-3 sm:p-4 border border-gray-100 shadow-sm hover:shadow-md transition-all text-left w-full min-w-0"
                >
                  <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                    <Icon size={18} className={iconColor} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-gray-800 truncate">{label}</span>
                  <ChevronRight size={14} className="text-gray-400 ml-auto shrink-0" />
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications + Announcements */}
        <div className="space-y-5">
          {/* Announcements */}
          {announcements.length > 0 && (
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Megaphone size={16} className="text-[#40A047]" />
                <h2 className="text-sm font-bold text-gray-900">Announcements</h2>
                <span className="ml-auto px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                  {announcements.length}
                </span>
              </div>
              <div className="space-y-2.5">
                {announcements.slice(0, 2).map((a) => (
                  <div key={a._id} className="p-3 bg-green-50/60 rounded-xl border border-green-100">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <p className="text-xs font-bold text-gray-800">{a.title}</p>
                      <p className="text-xs text-gray-400 whitespace-nowrap">{a.time}</p>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{a.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bell size={16} className="text-[#40A047]" />
                <h2 className="text-sm font-bold text-gray-900">Notifications</h2>
                {unreadCount > 0 && (
                  <span className="w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </div>
              <button
                onClick={() => navigate('/student/notifications')}
                className="text-xs text-[#40A047] font-semibold hover:underline"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {recentNotifs.map((n) => (
                <div
                  key={n._id}
                  className={`flex gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0 ${
                    !n.isRead ? 'opacity-100' : 'opacity-70'
                  }`}
                >
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bell size={14} className="text-[#40A047]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-gray-800 truncate">{n.title}</p>
                      {!n.isRead && <span className="w-2 h-2 bg-[#40A047] rounded-full flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{n.message}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
