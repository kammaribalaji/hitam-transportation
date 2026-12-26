import React, { memo } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { TopAvatar } from './TopAvatar.jsx'

export const AdminAvatarBlock = memo(function AdminAvatarBlock() {
  const { user } = useAuth()
  return (
    <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
      <TopAvatar user={user} />
      <div className="hidden md:block">
        <p className="text-xs font-semibold text-gray-800 leading-tight">{user?.name || 'Admin'}</p>
        <p className="text-[10px] text-gray-400">Super Admin</p>
      </div>
    </div>
  )
})

export default AdminAvatarBlock
