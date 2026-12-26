const { chromium } = require('playwright')

async function run() {
  const base = 'http://localhost:5174'

  const browser = await chromium.launch()
  const page = await browser.newPage()

  await page.viewportSize({ width: 1280, height: 800 })

  const errors = []
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', err => errors.push(err.message))

  await page.addInitScript(() => {
    try {
      localStorage.setItem('hitam_user', JSON.stringify({
        name: 'Test Student',
        rollNumber: '24E51A0557',
        role: 'STUDENT',
        transportFeePaid: true,
        isPaidStudent: true,
        isApplicationApproved: true,
        applicationStatus: 'APPROVED',
        avatarInitial: 'T',
      }))
      localStorage.setItem('hitam_token', 'testtoken')
    } catch (e) { /* ignore */ }
  })

  await page.goto(`${base}/student`, { waitUntil: 'load', timeout: 60000 })
  await page.waitForSelector('[data-testid="student-dashboard"]', { timeout: 30000, state: 'visible' })

  const html = await page.content()
  console.log('TITLE:', await page.title())
  console.log('URL:', page.url())
  console.log('HAS dashboard testid:', html.includes('data-testid="student-dashboard"'))

  const sticky = await page.locator('header.sticky.top-0.z-30').count()
  const sidebar = await page.locator('aside.flex.flex-col.w-60').count()
  const dashboardLink = await page.locator('a[href="/student"]').count()
  const bell = await page.locator('button[aria-label="Notifications"]').count()
  const feePaid = await page.locator('text=Transport Fee: Paid').count()
  const avatar = await page.locator('button:has-text("T")').count()
  const moreBtn = await page.locator('button:has-text("More")').count()
  const profileLink = await page.locator('a[href="/student/profile"]').count()
  const logoutBtn = await page.locator('button:has-text("Logout")').count()
  const notifNav = await page.locator('a[href="/student/notifications"]').count()
  const profileNav = await page.locator('a[href="/student/profile"]').count()
  const paymentNav = await page.locator('a[href="/student/payment"]').count()
  const appStatusNav = await page.locator('a[href="/student/application-status"]').count()

  console.log('sticky header count:', sticky)
  console.log('sidebar count:', sidebar)
  console.log('dashboard link count:', dashboardLink)
  console.log('bell button count:', bell)
  console.log('fee Paid text count:', feePaid)
  console.log('avatar button count:', avatar)
  console.log('More button count:', moreBtn)
  console.log('profile link (href) count:', profileLink)
  console.log('Logout button count:', logoutBtn)
  console.log('navigate to /student/notifications count:', notifNav)
  console.log('navigate to /student/profile count:', profileNav)
  console.log('navigate to /student/payment count:', paymentNav)
  console.log('navigate to /student/application-status count:', appStatusNav)

  // desired nav links on desktop line
  const navLinks = await page.locator('nav').first().locator('a').all()
  const linkTexts = []
  for (const el of navLinks) {
    const txt = (await el.textContent()).trim()
    const href = await el.getAttribute('href')
    linkTexts.push({ href, text: txt })
  }
  console.log('desktop nav links:', JSON.stringify(linkTexts, null, 2))

  if (errors.length) {
    console.log('CONSOLE ERRORS:')
    errors.forEach(e => console.log('  -', e))
  } else {
    console.log('no console errors')
  }

  await browser.close()
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
