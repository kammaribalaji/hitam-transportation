import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext.jsx'
import { useAuth } from './hooks/useAuth.js'
import { SpinningWheel } from './components/AllPageLoaders.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

// Auth & Public
const LoginPage = lazy(() => import('./pages/auth/LoginPage.jsx'))
const TransportApplicationPage = lazy(() => import('./pages/public/TransportApplicationPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage.jsx'))

// Student pages
const StudentLayout = lazy(() => import('./components/layout/StudentLayout.jsx'))
const StudentDashboard = lazy(() => import('./pages/student/StudentDashboard.jsx'))
const BookSeatPage = lazy(() => import('./pages/student/BookSeatPage.jsx'))
const MyPassPage = lazy(() => import('./pages/student/MyPassPage.jsx'))
const LiveTrackingPage = lazy(() => import('./pages/student/LiveTrackingPage.jsx'))
const WhereIsMyBusPage = lazy(() => import('./pages/student/WhereIsMyBusPage.jsx'))
const BusResultsPage = lazy(() => import('./pages/student/BusResultsPage.jsx'))
const ContactsPage = lazy(() => import('./pages/student/ContactsPage.jsx'))

// Driver pages
const DriverLayout = lazy(() => import('./components/layout/DriverLayout.jsx'))
const DriverDashboard = lazy(() => import('./pages/driver/DriverDashboard.jsx'))
const MyTripsPage = lazy(() => import('./pages/driver/MyTripsPage.jsx'))
const StudentListPage = lazy(() => import('./pages/driver/StudentListPage.jsx'))
const QRScannerPage = lazy(() => import('./pages/driver/QRScannerPage.jsx'))
const LiveNavigationPage = lazy(() => import('./pages/driver/LiveNavigationPage.jsx'))
const VehicleStatusPage = lazy(() => import('./pages/driver/VehicleStatusPage.jsx'))
const FuelLogPage = lazy(() => import('./pages/driver/FuelLogPage.jsx'))
const ReportIssuePage = lazy(() => import('./pages/driver/ReportIssuePage.jsx'))
const DriverNotificationsPage = lazy(() => import('./pages/driver/DriverNotificationsPage.jsx'))
const DriverProfilePage = lazy(() => import('./pages/driver/DriverProfilePage.jsx'))

// Admin pages
const AdminLayout = lazy(() => import('./components/layout/AdminLayout.jsx'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard.jsx'))
const StudentsPage = lazy(() => import('./pages/admin/StudentsPage.jsx'))
const DriversPage = lazy(() => import('./pages/admin/DriversPage.jsx'))
const RoutesPage = lazy(() => import('./pages/admin/RoutesPage.jsx'))
const BusesPage = lazy(() => import('./pages/admin/BusesPage.jsx'))
const BookingsPage = lazy(() => import('./pages/admin/BookingsPage.jsx'))
const ComplaintsPage = lazy(() => import('./pages/admin/ComplaintsPage.jsx'))
const ReportsPage = lazy(() => import('./pages/admin/ReportsPage.jsx'))
const AnalyticsPage = lazy(() => import('./pages/admin/AnalyticsPage.jsx'))
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage.jsx'))
const AnnouncementsPage = lazy(() => import('./pages/admin/AnnouncementsPage.jsx'))
const ImportPage = lazy(() => import('./pages/admin/ImportPage.jsx'))
const HypegpsDevicesPage = lazy(() => import('./pages/admin/HypegpsDevicesPage.jsx'))
const ApplicationsPage = lazy(() => import('./pages/admin/ApplicationsPage.jsx'))

const LoaderFallback = ({ text = 'Loading page…' }) => (
  <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC]">
    <SpinningWheel text={text} />
  </div>
)

const ProtectedRoute = ({ children, allowedRoles }) => {
  const ctx = useAuth()
  if (!ctx) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC]">
        <p className="text-gray-700">Auth context not ready.</p>
      </div>
    )
  }
  const { user, loading } = ctx
  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC]">
      <SpinningWheel text="Loading HITAM Transport…" />
    </div>
  )
  if (!user) return <Navigate to="/login" replace />
  const currentRole = String(user.role || 'STUDENT').toUpperCase()
  if (allowedRoles && !allowedRoles.map(r => r.toUpperCase()).includes(currentRole)) {
    if (currentRole === 'ADMIN') return <Navigate to="/admin" replace />
    if (currentRole === 'DRIVER') return <Navigate to="/driver" replace />
    return <Navigate to="/student" replace />
  }
  return children
}

function AppRoutes() {
  const ctx = useAuth()
  const { user, loading } = ctx

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC]">
        <SpinningWheel text="Checking your session…" />
      </div>
    )
  }

  const role = String(user?.role || 'STUDENT').toUpperCase()
  const isPaid = Boolean(user?.transportFeePaid || user?.isPaidStudent)
  const appStatus = String(user?.applicationStatus || (isPaid ? 'APPROVED' : 'NOT_SUBMITTED')).toUpperCase()
  const isApproved = Boolean(user?.isApplicationApproved && (isPaid || appStatus === 'APPROVED'))

  let studentDestination = '/student'
  if (role === 'STUDENT') {
    if (isPaid) {
      studentDestination = '/student'
    } else {
      studentDestination = '/student/find-bus'
    }
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          !user ? (
            <Suspense fallback={<LoaderFallback text="Loading login…" />}>
              <LoginPage />
            </Suspense>
          ) : (
            <Navigate
              to={
                role === 'ADMIN'
                  ? '/admin'
                  : role === 'DRIVER'
                  ? '/driver'
                  : studentDestination
              }
              replace
            />
          )
        }
      />
      <Route path="/transport-application" element={
        <Suspense fallback={<LoaderFallback text="Loading form…" />}>
          <TransportApplicationPage />
        </Suspense>
      } />
      <Route path="/apply" element={user?.role === 'STUDENT' ? <Navigate to="/student/apply" replace /> : <TransportApplicationPage />} />

      {/* Student Routes */}
      <Route path="/student" element={
        <Suspense fallback={<LoaderFallback text="Loading student dashboard…" />}>
          <ProtectedRoute allowedRoles={['STUDENT', 'STAFF']}>
            <StudentLayout />
          </ProtectedRoute>
        </Suspense>
      }>
        <Route index element={
          <Suspense fallback={<LoaderFallback text="Loading dashboard…" />}>
            <StudentDashboard />
          </Suspense>
        } />
        <Route path="apply" element={
          <Suspense fallback={<LoaderFallback text="Loading form…" />}>
            <TransportApplicationPage />
          </Suspense>
        } />
        <Route path="book-seat" element={
          <Suspense fallback={<LoaderFallback text="Loading seat selector…" />}>
            <BookSeatPage />
          </Suspense>
        } />
        <Route path="my-pass" element={
          <Suspense fallback={<LoaderFallback text="Loading pass…" />}>
            <MyPassPage />
          </Suspense>
        } />
        <Route path="find-bus" element={
          <Suspense fallback={<LoaderFallback text="Loading bus search…" />}>
            <WhereIsMyBusPage />
          </Suspense>
        } />
        <Route path="where-is-my-bus" element={
          <Suspense fallback={<LoaderFallback text="Loading bus search…" />}>
            <WhereIsMyBusPage />
          </Suspense>
        } />
        <Route path="bus-results" element={
          <Suspense fallback={<LoaderFallback text="Loading bus results…" />}>
            <BusResultsPage />
          </Suspense>
        } />
        <Route path="tracking" element={
          <Suspense fallback={<LoaderFallback text="Loading tracking…" />}>
            <LiveTrackingPage />
          </Suspense>
        } />
        <Route path="live-tracking" element={
          <Suspense fallback={<LoaderFallback text="Loading tracking…" />}>
            <LiveTrackingPage />
          </Suspense>
        } />
        <Route path="contacts" element={
          <Suspense fallback={<LoaderFallback text="Loading contacts…" />}>
            <ContactsPage />
          </Suspense>
        } />
      </Route>

      {/* Driver Routes */}
      <Route path="/driver" element={
        <Suspense fallback={<LoaderFallback text="Loading driver portal…" />}>
          <ProtectedRoute allowedRoles={['DRIVER']}>
            <DriverLayout />
          </ProtectedRoute>
        </Suspense>
      }>
        <Route index element={
          <Suspense fallback={<LoaderFallback text="Loading driver dashboard…" />}>
            <DriverDashboard />
          </Suspense>
        } />
        <Route path="trips" element={
          <Suspense fallback={<LoaderFallback text="Loading trips…" />}>
            <MyTripsPage />
          </Suspense>
        } />
        <Route path="students" element={
          <Suspense fallback={<LoaderFallback text="Loading student list…" />}>
            <StudentListPage />
          </Suspense>
        } />
        <Route path="scan-qr" element={
          <Suspense fallback={<LoaderFallback text="Loading scanner…" />}>
            <QRScannerPage />
          </Suspense>
        } />
        <Route path="navigation" element={
          <Suspense fallback={<LoaderFallback text="Loading navigation…" />}>
            <LiveNavigationPage />
          </Suspense>
        } />
        <Route path="vehicle" element={
          <Suspense fallback={<LoaderFallback text="Loading vehicle status…" />}>
            <VehicleStatusPage />
          </Suspense>
        } />
        <Route path="fuel" element={
          <Suspense fallback={<LoaderFallback text="Loading fuel log…" />}>
            <FuelLogPage />
          </Suspense>
        } />
        <Route path="report-issue" element={
          <Suspense fallback={<LoaderFallback text="Loading report form…" />}>
            <ReportIssuePage />
          </Suspense>
        } />
        <Route path="notifications" element={
          <Suspense fallback={<LoaderFallback text="Loading notifications…" />}>
            <DriverNotificationsPage />
          </Suspense>
        } />
        <Route path="profile" element={
          <Suspense fallback={<LoaderFallback text="Loading profile…" />}>
            <DriverProfilePage />
          </Suspense>
        } />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={
        <Suspense fallback={<LoaderFallback text="Loading admin portal…" />}>
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminLayout />
          </ProtectedRoute>
        </Suspense>
      }>
        <Route index element={
          <Suspense fallback={<LoaderFallback text="Loading admin dashboard…" />}>
            <AdminDashboard />
          </Suspense>
        } />
        <Route path="students" element={
          <Suspense fallback={<LoaderFallback text="Loading students…" />}>
            <StudentsPage />
          </Suspense>
        } />
        <Route path="applications" element={
          <Suspense fallback={<LoaderFallback text="Loading applications…" />}>
            <ApplicationsPage />
          </Suspense>
        } />
        <Route path="drivers" element={
          <Suspense fallback={<LoaderFallback text="Loading drivers…" />}>
            <DriversPage />
          </Suspense>
        } />
        <Route path="routes" element={
          <Suspense fallback={<LoaderFallback text="Loading routes…" />}>
            <RoutesPage />
          </Suspense>
        } />
        <Route path="import" element={
          <Suspense fallback={<LoaderFallback text="Loading import…" />}>
            <ImportPage />
          </Suspense>
        } />
        <Route path="buses" element={
          <Suspense fallback={<LoaderFallback text="Loading buses…" />}>
            <BusesPage />
          </Suspense>
        } />
        <Route path="bookings" element={
          <Suspense fallback={<LoaderFallback text="Loading bookings…" />}>
            <BookingsPage />
          </Suspense>
        } />
        <Route path="complaints" element={
          <Suspense fallback={<LoaderFallback text="Loading complaints…" />}>
            <ComplaintsPage />
          </Suspense>
        } />
        <Route path="reports" element={
          <Suspense fallback={<LoaderFallback text="Loading reports…" />}>
            <ReportsPage />
          </Suspense>
        } />
        <Route path="analytics" element={
          <Suspense fallback={<LoaderFallback text="Loading analytics…" />}>
            <AnalyticsPage />
          </Suspense>
        } />
        <Route path="announcements" element={
          <Suspense fallback={<LoaderFallback text="Loading announcements…" />}>
            <AnnouncementsPage />
          </Suspense>
        } />
        <Route path="gps" element={
          <Suspense fallback={<LoaderFallback text="Loading GPS devices…" />}>
            <HypegpsDevicesPage />
          </Suspense>
        } />
        <Route path="settings" element={
          <Suspense fallback={<LoaderFallback text="Loading settings…" />}>
            <AdminSettingsPage />
          </Suspense>
        } />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={
        <Suspense fallback={<LoaderFallback text="Loading page…" />}>
          <NotFoundPage />
        </Suspense>
      } />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: { fontFamily: 'Inter', fontSize: '14px', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' },
              success: { iconTheme: { primary: '#40A047', secondary: '#fff' } },
            }}
          />
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  )
}
