import { memo } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { NotificationBell } from './NotificationBell.jsx'
import { TopAvatar } from './TopAvatar.jsx'
import { TopLogout } from './TopLogout.jsx'

export const HeaderTop = memo(function HeaderTop({ onNotificationClick, onLogout }) {
  const { user } = useAuth()

  return (
    <div className="flex items-center gap-2 ml-2 flex-shrink-0">
      <NotificationBell onClick={onNotificationClick} user={user} />
      <TopAvatar user={user} />
      <TopLogout onClick={onLogout} />
    </div>
  )
})

export default HeaderTop
