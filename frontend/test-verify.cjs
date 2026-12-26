const { readFileSync, existsSync } = require('fs')
const { join } = require('path')
const { JSDOM } = require('jsdom')

const base = join(__dirname, 'dist')

const html = readFileSync(join(base, 'index.html'), 'utf8')
const dom = new JSDOM(html, { runScripts: 'dangerously', resources: 'usable' })
const doc = dom.window.document

// Replace the script src with the built entry JS so the SPA code is actually evaluated.
const scripts = Array.from(doc.querySelectorAll('script[src]'))
scripts.forEach(script => {
  const src = script.getAttribute('src')
  const filePath = join(base, src)
  if (existsSync(filePath)) {
    script.setAttribute('src', filePath)
  }
})

const errors = []
dom.window.addEventListener('error', (e) => errors.push('JS error: ' + (e.message || e)))
dom.window.addEventListener('unhandledrejection', () => errors.push('unhandled promise'))

setTimeout(() => {
  const body = dom.window.document.querySelector('body')
  console.log('DESKTOP body classes:', Array.from(body.classList).join(' '))
  const root = body.querySelector('#root > div')
  console.log('DESKTOP root classes:', root ? Array.from(root.classList).join(' ') : 'none')

  const navs = Array.from(body.querySelectorAll('nav'))
  console.log('DESKTOP navs:')
  navs.forEach(n => {
    console.log('  -', n.tagName.toLowerCase(), Array.from(n.classList).join(' '))
  })

  const topNav = body.querySelector('header.sticky.top-0.z-30')
  console.log('DESKTOP top nav present:', !!(topNav))
  console.log('DESKTOP sidebar present:', !!(body.querySelector('aside.flex.flex-col.w-60')))

  const dashboardLink = body.querySelector('a[href="/student"]')
  console.log('DESKTOP dashboard link present:', !!(dashboardLink))

  const dashboardMark = body.querySelector('[data-testid="student-dashboard"]')
  console.log('DESKTOP student dashboard present:', !!(dashboardMark))

  if (errors.length) {
    console.log('CONSOLE ERRORS:')
    errors.forEach(e => console.log('  -', e))
    process.exit(1)
  } else {
    console.log('No console errors.')
  }

  dom.window.close()
}, 25000)
