const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const { JSDOM } = require('jsdom')

const PORT = 5174
const base = `http://localhost:${PORT}`

function get(pathname) {
  return new Promise((resolve, reject) => {
    http.get(base + pathname, res => {
      const chunks = []
      res.on('data', c => chunks.push(c))
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    }).on('error', reject)
  })
}

async function run() {
  const html = await get('/')
  const dom = new JSDOM(html, {
    url: base + '/',
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
  })
  const win = dom.window
  const root = win.document.getElementById('root')

  console.log('TITLE:', win.document.title)
  console.log('HAS root:', !!root)

  win.localStorage.setItem('hitam_user', JSON.stringify({
    name: 'Test Student',
    rollNumber: '24E51A0557',
    role: 'STUDENT',
    transportFeePaid: true,
    isPaidStudent: true,
    isApplicationApproved: true,
    applicationStatus: 'APPROVED',
    avatarInitial: 'T',
  }))
  win.localStorage.setItem('hitam_token', 'testtoken')

  // Wait a little for any immediate script side effects
  await new Promise(r => setTimeout(r, 450))

  console.log('\n--- RENDERED ASSERTIONS ---')
  const dash = root ? root.querySelector('[data-testid="student-dashboard"]') : null
  console.log('dashboard testid present:', !!dash)

  const header = root ? root.querySelector('header.sticky.top-0.z-30') : null
  console.log('sticky top header present:', !!header)

  const sidebar = root ? root.querySelector('aside.flex.flex-col.w-60') : null
  console.log('sidebar present:', !!sidebar)

  const nav = root ? root.querySelector('nav') : null
  console.log('nav present:', !!nav)

  if (nav) {
    const links = Array.from(nav.querySelectorAll('a[href]')).map(a => ({
      href: a.getAttribute('href'),
      text: a.textContent.trim(),
    }))
    console.log('top-nav links:', JSON.stringify(links, null, 2))

    const hasDashboard = links.some(l => l.href === '/student')
    const hasBus = links.some(l => l.href === '/student/find-bus')
    const hasTracking = links.some(l => l.href === '/student/tracking')
    const hasMyPass = links.some(l => l.href === '/student/my-pass')
    const hasBookSeat = links.some(l => l.href === '/student/book-seat')
    const hasContacts = links.some(l => l.href === '/student/contacts')
    const hasNotifications = links.some(l => l.href === '/student/notifications')
    const hasProfileNav = links.some(l => l.href === '/student/profile')
    const hasPaymentNav = links.some(l => l.href === '/student/payment')
    const hasAppStatusNav = links.some(l => l.href === '/student/application-status')

    console.log('has /student (Dashboard):', hasDashboard)
    console.log('has /student/find-bus (Bus):', hasBus)
    console.log('has /student/tracking (Tracking):', hasTracking)
    console.log('has /student/my-pass (My Pass):', hasMyPass)
    console.log('has /student/book-seat (Book Seat):', hasBookSeat)
    console.log('has /student/contacts (Contacts):', hasContacts)

    console.log('\n--- REMOVED NAV LINKS (should be absent) ---')
    console.log('has /student/notifications (removed):', hasNotifications)
    console.log('has /student/profile nav (removed):', hasProfileNav)
    console.log('has /student/payment nav (removed):', hasPaymentNav)
    console.log('has /student/application-status nav (removed):', hasAppStatusNav)
  } else {
    console.log('top-nav links: none rendered')
  }

  // Right-side elements: fee Paid, bell, avatar
  const bodyHTML = root ? root.innerHTML : ''
  console.log('fee Paid text in body:', bodyHTML.includes('Transport Fee: Paid'))
  console.log('notification bell button present:', !!root?.querySelector('button[aria-label="Notifications"]'))
  const avatarBtn = root ? Array.from(root.querySelectorAll('button')).find(b => b.textContent.trim() === 'T') : null
  console.log('avatar (U) button present:', !!avatarBtn)

  // Profile link + Logout button must exist in the More/avatar dropdown
  const profileLink = root ? root.querySelector('a[href="/student/profile"]') : null
  console.log('profile link present:', !!profileLink)
  const logoutBtn = root ? Array.from(root.querySelectorAll('button')).some(b => b.textContent.includes('Logout')) : false
  console.log('Logout button present:', logoutBtn)

  // Mobile bottom nav presence
  const mobileNav = root ? root.querySelector('nav.fixed.bottom-0.left-0.right-0.z-40') : null
  console.log('mobile bottom nav present:', !!mobileNav)
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
