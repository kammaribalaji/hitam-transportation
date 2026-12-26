const http = require('node:http')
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

  // Seed auth state after the document is parsed so AuthContext can read it
  // when it initializes on the next tick.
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

  // Wait for React to render and any side-effect scripts to run.
  await new Promise(r => setTimeout(r, 700))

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

    const labels = ['Dashboard', 'Bus', 'Tracking', 'My Pass', 'Book Seat', 'Contacts']
    console.log('\n--- DESIRED NAV LINKS (should be present) ---')
    labels.forEach(label => console.log(label + ' present:', links.some(l => l.text === label)))

    const removed = ['Notifications', 'Profile', 'Payments', 'Application Status']
    console.log('\n--- REMOVED NAV LINKS (should be absent) ---')
    removed.forEach(label => console.log(label + ' present:', links.some(l => l.text === label)))

    const hasNotificationsHref = links.some(l => l.href === '/student/notifications')
    const hasProfileHref = links.some(l => l.href === '/student/profile')
    const hasPaymentHref = links.some(l => l.href === '/student/payment')
    const hasAppStatusHref = links.some(l => l.href === '/student/application-status')
    console.log('has /student/notifications href (removed):', hasNotificationsHref)
    console.log('has /student/profile href (removed):', hasProfileHref)
    console.log('has /student/payment href (removed):', hasPaymentHref)
    console.log('has /student/application-status href (removed):', hasAppStatusHref)
  } else {
    console.log('top-nav links: none rendered')
  }

  // Right-side elements: fee Paid, bell, avatar
  const bodyHTML = root ? root.innerHTML : ''
  console.log('\n--- RIGHT-SIDE ELEMENTS ---')
  console.log('fee Paid text in body:', bodyHTML.includes('Transport Fee: Paid'))
  console.log('notification bell button present:', !!root?.querySelector('button[aria-label="Notifications"]'))
  const avatarBtn = root ? Array.from(root.querySelectorAll('button')).find(b => b.textContent.trim() === 'T') : null
  console.log('avatar (U) button present:', !!avatarBtn)
  const profileLink = root ? root.querySelector('a[href="/student/profile"]') : null
  console.log('profile link present (avatar/Menu):', !!profileLink)
  const logoutBtn = root ? Array.from(root.querySelectorAll('button')).some(b => b.textContent.includes('Logout')) : false
  console.log('Logout button present:', logoutBtn)

  // Mobile bottom nav presence
  const mobileNav = root ? root.querySelector('nav.fixed.bottom-0.left-0.right-0.z-40') : null
  console.log('\n--- MOBILE ---')
  console.log('mobile bottom nav present:', !!mobileNav)
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
