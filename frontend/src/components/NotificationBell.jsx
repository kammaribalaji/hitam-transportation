import { useState, useEffect, useRef, useCallback } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { Bell } from './StudentIcons.jsx'

export function NotificationBell({ onClick }) {
  const { user } = useAuth()
  const [count, setCount] = useState(0)
  const [pulse, setPulse] = useState(false)
  const ref = useRef(null)
  const polled = useRef(false)

  const markRead = useCallback(async () => {
    try {
      const res = await fetch('/api/notifications/mark-all-read', { method: 'PUT' })
      if (!res.ok) throw new Error('mark-all-read failed')
      setCount(0)
    } catch (err) {
      console.warn('[NotificationBell] mark-all-read failed:', err?.message)
    }
  }, [])

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/notifications')
      if (!res.ok) throw new Error('notifications fetch failed')
      const data = await res.json()
      const list = Array.isArray(data) ? data : Array.isArray(data.data) ? data.data : []
      const unread = list.filter((n) => {
        if (n.isRead) return false
        const role = String(n.targetRole || '').toUpperCase()
        if (role === 'DRIVER') return !n.targetId || String(user?.rollNumber || '').toUpperCase() === String(n.targetId || '').toUpperCase()
        return true
      }).length
      setCount(unread)
      polled.current = true
    } catch (err) {
      if (!polled.current) {
        setCount(0)
        polled.current = true
      }
    }
  }, [])

  useEffect(() => {
    if (!user || user.role === 'ADMIN') {
      setCount(0)
      polled.current = false
      return
    }
    if (user.role === 'DRIVER' && !user.assignedBusNumber) {
      setCount(0)
      polled.current = false
      return
    }
    polled.current = false
    refresh()
    const id = setInterval(refresh, 20000)
    return () => clearInterval(id)
  }, [user, refresh])

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      markRead()
    }
  }

        const showDot = user && user.role !== 'ADMIN' && count > 0

  return (
    <button
      type="button"
      ref={ref}
      onClick={handleClick}
      className={[
        'relative p-2 rounded-lg transition-colors',
        onClick
          ? 'hover:bg-gray-100'
          : 'hover:bg-gray-100 active:bg-gray-200',
        pulse ? 'animate-pulse' : '',
      ].join(' ')}
      aria-label={`Notifications${count > 0 ? ', ' + count + ' unread' : ''}`}
      aria-live={count > 0 ? 'polite' : undefined}
    >
      {showDot ? (
       <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
      ) : (
       <span className="absolute top-1 right-1 w-2 h-2 bg-gray-200 rounded-full" aria-hidden="true" />
      )}
      <Bell size={17} className="text-gray-700" aria-hidden="true" />
    </button>
  )
}

export default NotificationBell
