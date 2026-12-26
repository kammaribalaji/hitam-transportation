const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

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
  const { JSDOM } = require('jsdom')
  const dom = new JSDOM(html, { url: base + '/student' })
  const win = dom.window
  const root = win.document.getElementById('root')

  console.log('TITLE:', win.document.title)
  console.log('HAS root:', !!root)

  if (!root) {
    console.log('ROOT MISSING — cannot verify nav from built HTML alone')
    return
  }

  console.log('\n--- BUILT-HTML NAV ASSERTIONS (desktop line) ---')

  const header = root.querySelector('header.sticky.top-0.z-30')
  console.log('sticky top header present:', !!header)

  const sidebar = root.querySelector('aside.flex.flex-col.w-60')
  console.log('sidebar present:', !!sidebar)

  // Vite React build renders nav via scripts; built HTML may contain none of
  // the runtime nav. So we additionally check dist JS static strings.
  console.log('\n--- DIST JS STATIC ROUTE STRINGS ---')
  const jsFile = path.resolve(__dirname, 'dist', 'assets', 'index-CHdaPeT-.js')
  const js = fs.readFileSync(jsFile, 'utf8')

  const routes = []
  const re = /"\/student(?:\/[a-z0-9-]+)?"/g
  let m
  while ((m = re.exec(js))) {
    routes.push(m[0].slice(1, -1))
  }
  const uniqueRoutes = [...new Set(routes)].sort()
  console.log('student route strings in dist JS:', uniqueRoutes)

  const removedRoutes = [
    '/student/notifications',
    '/student/profile',
    '/student/payment',
    '/student/application-status',
  ]
  const presentRemoved = removedRoutes.filter(r => uniqueRoutes.includes(r))
  console.log('REMOVED routes still present in dist JS (should be empty):', presentRemoved)

  // Top nav links are rendered at runtime; check source for the primary-
  // nav label strings that only the new layout includes, and for the
  // removed labels that should no longer appear.
  console.log('\n--- LABEL STRINGS IN DIST JS ---')
  const labels = [
    'Dashboard',
    'Bus',
    'Tracking',
    'My Pass',
    'Book Seat',
    'Contacts',
    'Notifications',
    'Profile',
    'Payments',
    'Application Status',
  ]
  const labelPresent = labels.map(l => ({ label: l, present: js.includes(l) }))
  labelPresent.forEach(l => console.log(l.label + ' present:', l.present))

  // Confirm the new More/avatar/Logout structure strings exist
  const structuralStrings = [
    'More',
    'Logout',
    'Profile',
    'Transport Fee: Paid',
    'Notification bell — visual indicator only',
    'no /student/notifications route/page',
  ]
  structuralStrings.forEach(s => console.log('structural string present:', s, '=>', js.includes(s)))
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
