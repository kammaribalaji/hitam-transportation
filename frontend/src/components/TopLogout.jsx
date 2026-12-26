import { memo } from 'react'
import { LogOut } from './StudentIcons.jsx'

export const TopLogout = memo(function TopLogout({ onClick }) {
  const handleClick = () => {
    if (onClick) onClick()
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
      aria-label="Logout"
      title="Logout"
    >
      <LogOut size={17} aria-hidden="true" />
    </button>
  )
})

export default TopLogout
