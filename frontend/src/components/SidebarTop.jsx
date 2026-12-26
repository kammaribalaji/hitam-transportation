import { memo } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { TopAvatar } from './TopAvatar.jsx'

export const SidebarTop = memo(function SidebarTop({ user, role }) {
  const authUser = useAuth().user
  const displayUser = user || authUser

  return (
    <div className="flex items-center gap-3 min-w-0">
      <TopAvatar user={displayUser} />
    </div>
  )
})

export default SidebarTop
