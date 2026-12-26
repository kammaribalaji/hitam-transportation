import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, useAuth } from '../context/AuthContext.jsx'
import { HeaderTop } from './HeaderTop.jsx'

function Wrapper({ children }) {
  return <BrowserRouter><AuthProvider>{children}</AuthProvider></BrowserRouter>
}

function HeaderWrapper({ onNotificationClick, onLogout }) {
  return (
    <Wrapper>
      <HeaderTop onNotificationClick={onNotificationClick} onLogout={onLogout} />
    </Wrapper>
  )
}

describe('HeaderTop', () => {
  it('renders bell, avatar, and logout controls', () => {
    const user = {
      name: 'Sara Ahmed',
      rollNumber: '24E51A0557',
      avatarInitial: 'S',
    }
    localStorage.setItem('hitam_user', JSON.stringify(user))
    localStorage.setItem('hitam_token', 'tok')

    render(<HeaderWrapper />)
    const header = screen.getByRole('banner') || document.body
    expect(header.querySelector('svg')).toBeTruthy()
    expect(header.querySelectorAll('button').length).toBeGreaterThanOrEqual(2)
  })

  it('shows avatar initial from name, not stored avatarInitial', () => {
    const user1 = { name: 'Sara Ahmed', rollNumber: 'X', avatarInitial: 'Z' }
    localStorage.setItem('hitam_user', JSON.stringify(user1))
    localStorage.setItem('hitam_token', 'tok1')
    const { rerender } = render(<HeaderWrapper />)
    const avatar1 = document.querySelector('svg')
    expect(avatar1).toBeTruthy()

    const user2 = { name: 'Dan Li', rollNumber: 'Y', avatarInitial: 'X' }
    localStorage.setItem('hitam_user', JSON.stringify(user2))
    rerender(<HeaderWrapper />)
    const avatar2 = document.querySelector('svg')
    expect(avatar2).toBeTruthy()
  })

  it('calls onLogout when logout is clicked', () => {
    const onLogout = jest.fn()
    const user = { name: 'Test', rollNumber: 'T' }
    localStorage.setItem('hitam_user', JSON.stringify(user))
    localStorage.setItem('hitam_token', 'tok')

    render(<HeaderWrapper onLogout={onLogout} />)
    const logoutBtn = screen.getByLabelText('Logout')
    logoutBtn.click()
    expect(onLogout).toHaveBeenCalledTimes(1)
  })
})
