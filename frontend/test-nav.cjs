const { chromium } = require('playwright')
const { createServer } = require('http')
const { readFileSync, existsSync } = require('fs')
const { join } = require('path')
const { JSDOM } = require('jsdom')

function describeNavs(root) {
  if (!root) return []
  const navs = root.querySelectorAll('nav')
  const out = []
  navs.forEach(n => {
    const cls = Array.from(n.classList).join(' ')
    const buttons = Array.from(n.querySelectorAll('button, a'))
    out.push({ tag: n.tagName, classes: cls, buttons: buttons.map(b => ({ tag: b.tagName, text: b.textContent.trim(), href: b.getAttribute('href') })) })
  })
  return out
}

const MOCK_USER = JSON.stringify({
  name: 'Test Student',
  rollNumber: '24E51A0557',
  role: 'STUDENT',
  transportFeePaid: true,
  isPaidStudent: true,
  isApplicationApproved: true,
  applicationStatus: 'APPROVED',
  avatarInitial: 'T',
  department: 'CSE',
  year: '2nd Year',
  assignedRouteId: '15',
  assignedBusNumber: 'TS 09 UB 1315',
  boardingPoint: 'Campus Gate',
  feePaidAmount: 500,
  feeBalance: 0,
})

const MOCK_API = {
  '/api/auth/me': { status: 200, body: { user: JSON.parse(MOCK_USER) } },
  '/api/bookings/my': { status: 200, body: { data: { routeId: '15', seatNumber: 12, paymentStatus: 'PAID', busNumber: 'TS 09 UB 1315' } } },
  '/api/notifications': { status: 200, body: [] },
  '/api/routes': { status: 200, body: [{ id: '15', name: 'Route 15 - Ghat Road to HITAM Campus', busNumber: 'TS 09 UB 1315', pickupPoint: 'Campus Gate', reportingTime: '07:00 AM' }] },
  '/api/routes/15/stops': { status: 200, body: { stops: [{ id: '1', name: 'Campus Gate', latitude: 17.5953257, longitude: 78.4530613, stopTime: '07:00 AM', stopOrder: 1 }] } },
}

const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  const pathname = url.pathname

  if (pathname === '/' || pathname === '/index.html') {
    const file = join(__dirname, 'dist', pathname === '/' ? 'index.html' : pathname)
    if (!existsSync(file)) {
      res.writeHead(404)
      res.end('Not found')
      return
    }
    const ext = file.slice(file.lastIndexOf('.'))
    res.writeHead(200, { 'Content-Type': ext === '.html' ? 'text/html' : 'application/octet-stream' })
    res.end(readFileSync(file))
    return
  }

  if (pathname.startsWith('/assets/')) {
    const file = join(__dirname, 'dist', pathname)
    if (!existsSync(file)) {
      res.writeHead(404)
      res.end('Not found')
      return
    }
    const ext = file.slice(file.lastIndexOf('.'))
    res.writeHead(200, { 'Content-Type': ext === '.js' ? 'application/javascript' : ext === '.css' ? 'text/css' : 'application/octet-stream' })
    res.end(readFileSync(file))
    return
  }

  const mock = MOCK_API[pathname]
  if (mock) {
    res.writeHead(mock.status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(mock.body))
    return
  }

  res.writeHead(404)
  res.end('Not found')
})

async function run() {
  await new Promise(resolve => server.listen(5174, resolve))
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
      localStorage.setItem('hitam_user', MOCK_USER)
      localStorage.setItem('hitam_token', 'testtoken')
    } catch (e) {
      // ignore
    }
  })

  await page.goto(`${base}/student`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('[data-testid="student-dashboard"]', { timeout: 120000, state: 'attached' })

  const desktopHTML = await page.content()
  console.log('DESKTOP page title:', await page.title())
  console.log('DESKTOP URL:', page.url())
  console.log('DESKTOP has dashboard:', !!desktopHTML.includes('[data-testid="student-dashboard"]'))
  console.log('DESKTOP top nav elements:')
  const desktopDom = new JSDOM(desktopHTML)
  const dRoot = desktopDom.window.document.querySelector('#root > div')
  console.log(JSON.stringify(describeNavs(dRoot), null, 2))
  console.log('DESKTOP top nav present:', !!(dRoot && dRoot.querySelector('header.sticky.top-0.z-30')) || false)
  console.log('DESKTOP sidebar present:', !!(dRoot && dRoot.querySelector('aside.flex.flex-col.w-60')) || false)
  console.log('DESKTOP dashboard link present:', !!(dRoot && dRoot.querySelector('a[href="/student"]')) || false)

  if (errors.length) {
    console.log('CONSOLE ERRORS:')
    errors.forEach(e => console.log('  -', e))
  }

  await browser.close()
  server.close()
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
