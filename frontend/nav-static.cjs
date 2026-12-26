const fs = require('node:fs')
const path = require('node:path')
const http = require('node:http')

const JS = fs.readFileSync(path.resolve(__dirname, 'dist', 'assets', 'index-rx6mHvTh.js'), 'utf8')
const CSS = fs.readFileSync(path.resolve(__dirname, 'dist', 'assets', 'index-s24jmAhY.css'), 'utf8')

// Identify the chunk that contains the student layout by searching for the
// new primary nav label strings and the new TopNavLinks shape.
const hasNewLayout =
  JS.includes("label: 'Dashboard'") &&
  JS.includes("label: 'Bus'") &&
  JS.includes("label: 'Tracking'") &&
  JS.includes("label: 'My Pass'") &&
  JS.includes("label: 'Book Seat'") &&
  JS.includes("label: 'Contacts'") &&
  JS.includes('MoreHorizontal') &&
  JS.includes('Transport Fee: Paid')

console.log('new layout signals in JS:', hasNewLayout)

// Primary nav labels that should be present
const primaryLabels = [
  "label: 'Dashboard'",
  "label: 'Bus'",
  "label: 'Tracking'",
  "label: 'My Pass'",
  "label: 'Book Seat'",
  "label: 'Contacts'",
]
console.log('\n--- PRIMARY NAV LABELS (should be present) ---')
primaryLabels.forEach(l => console.log(l, '=>', JS.includes(l)))

// Removed top-nav labels that should NOT appear as declared nav items in
// the new layout (search for declarations with to: and label: together)
function topNavRemovedDecl(js, to, label) {
  // match a pattern like: to: '/student/notifications', icon: ..., label: 'Notifications'
  const re = new RegExp(
    `to:\\s*['"]\\/student\\/\\w+[\\s\\S]*?label:\\s*'${label}'`,
    'i'
  )
  return re.test(js)
}

const removedTopNav = [
  { to: '/student/notifications', label: 'Notifications' },
  { to: '/student/profile', label: 'Profile' },
  { to: '/student/payment', label: 'Payments' },
  { to: '/student/application-status', label: 'Application Status' },
]

console.log('\n--- REMOVED TOP-NAV DECLARATIONS (should be absent) ---')
removedTopNav.forEach(({ to, label }) => {
  console.log(`to ${to} + label '${label}' as a top-nav item =>`, topNavRemovedDecl(JS, to, label))
})

// Assert that the built HTML references the correct JS and CSS files.
console.log('\n--- BUILT HTML ASSET REFERENCES ---')
const HTML = fs.readFileSync(path.resolve(__dirname, 'dist', 'index.html'), 'utf8')
const jsSrc = /src="\/assets\/index-[a-zA-Z0-9]+\.js"/.exec(HTML)
const cssHref = /href="\/assets\/index-[a-zA-Z0-9]+\.css"/.exec(HTML)
console.log('HTML JS src:', jsSrc ? jsSrc[0] : 'NONE')
console.log('HTML CSS href:', cssHref ? cssHref[0] : 'NONE')

// Confirm that the served JS file matches the filename referenced in HTML.
const jsFileInHtml = jsSrc ? jsSrc[0].slice(5, -1) : null
const cssFileInHtml = cssHref ? cssHref[0].slice(6, -1) : null
console.log('JS file on disk matches HTML ref:', jsFileInHtml ? fs.existsSync(path.resolve(__dirname, 'dist', jsFileInHtml)) : false)
console.log('CSS file on disk matches HTML ref:', cssFileInHtml ? fs.existsSync(path.resolve(__dirname, 'dist', cssFileInHtml)) : false)

// For the JS and CSS files referenced by HTML, confirm HTTP 200 from the
// mock server if it is reachable.
function httpStatus(url) {
  return new Promise((resolve) => {
    http.get(url, res => resolve(res.status)).on('error', () => resolve(null))
  })
}

console.log('\n--- ASSET HTTP STATUS (mock server) ---')
const base = 'http://localhost:5174'
const jsUrl = base + '/' + jsFileInHtml
const cssUrl = base + '/' + cssFileInHtml
httpStatus(base + '/').then(s => console.log('index.html:', s)).catch(() => {})
httpStatus(jsUrl).then(s => console.log('JS asset:', s, '->', jsFileInHtml)).catch(() => {})
httpStatus(cssUrl).then(s => console.log('CSS asset:', s, '->', cssFileInHtml)).catch(() => {})
httpStatus(base + '/api/auth/me').then(s => console.log('api/auth/me:', s)).catch(() => {})

console.log('\n--- SUMMARY ---')
console.log('primary nav labels present:',
  primaryLabels.every(l => JS.includes(l)))
console.log('removed top-nav declarations present (should be false):',
  removedTopNav.some(({ to, label }) => topNavRemovedDecl(JS, to, label)))
console.log('HTML references valid JS/CSS on disk:',
  !!jsFileInHtml && fs.existsSync(path.resolve(__dirname, 'dist', jsFileInHtml)) &&
  !!cssFileInHtml && fs.existsSync(path.resolve(__dirname, 'dist', cssFileInHtml)))
