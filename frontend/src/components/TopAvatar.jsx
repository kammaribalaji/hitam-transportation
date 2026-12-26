import { useState, useEffect, useRef, useCallback, memo } from 'react'
import { useAuth } from '../hooks/useAuth.js'

function firstLetter(name) {
  if (!name) return null
  const trimmed = String(name).trim()
  if (!trimmed) return null
  return trimmed.charAt(0).toUpperCase()
}

export const TopAvatar = memo(function TopAvatar({ user }) {
  const authUser = useAuth().user
  const displayUser = user || authUser

  const getLetter = useCallback(() => {
    const candidate = displayUser?.name ?? null
    return firstLetter(candidate)
  }, [displayUser])

  const [letter, setLetter] = useState(() => firstLetter(displayUser?.name))
  const prevName = useRef(displayUser?.name)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    const name = displayUser?.name
    const next = firstLetter(name)
    setLetter(() => next)
    return () => {
      mounted.current = false
    }
  }, [displayUser, getLetter])

  useEffect(() => {
    return () => {
      mounted.current = false
    }
  }, [])

  const showLetter = letter != null

  return (
    <div
      className="relative inline-flex items-center justify-center overflow-hidden"
      style={{
        width: 34,
        height: 34,
      }}
      aria-label={displayUser ? `Avatar for ${displayUser?.name || 'user'}` : 'Avatar loading'}
    >
      <svg
        viewBox="0 0 40 40"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="20"
          fill="url(#avatarGrad)"
        />
        <defs>
          <linearGradient id="avatarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2bb5a0" />
            <stop offset="1" stopColor="#167f6a" />
          </linearGradient>
        </defs>
      </svg>

      {showLetter ? (
        <span
          className="relative z-10 text-white text-lg font-bold select-none"
          style={{
            lineHeight: 1,
            fontSize: '18px',
          }}
        >
          {letter}
        </span>
      ) : (
        <span className="relative z-10 w-6 h-6 border border-white/30 rounded-full block" aria-hidden="true" />
      )}
    </div>
  )
})

export default TopAvatar
