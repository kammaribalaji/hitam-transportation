const fs = require('node:fs')
const path = require('node:path')

const src = fs.readFileSync(path.resolve(__dirname, 'src', 'components', 'layout', 'StudentLayout.jsx'), 'utf8')

const checks = [
  ['primaryNavItems notifications', /to: ['"]\/student\/notifications['"]/],
  ['primaryNavItems profile', /to: ['"]\/student\/profile['"]/],
  ['primaryNavItems payment', /to: ['"]\/student\/payment['"]/],
  ['primaryNavItems application-status', /to: ['"]\/student\/application-status['"]/],
  ['secondaryNavItems present', /const secondaryNavItems = \[/],
  ['TopNavLinks to /student/notifications', /to={['"]\/student\/notifications['"]}/],
  ['TopNavLinks to /student/profile', /to={['"]\/student\/profile['"]}/],
  ['Bell NavLink to /student/notifications', /NavLink[^>]*to={['"]\/student\/notifications['"]}/],
  ['AvatarDropdown to /student/profile', /NavLink[^>]*to={['"]\/student\/profile['"]}/],
  ['MobileBottomNav secondary items', /MobileBottomNav[^}]*\(.*secondaryNavItems/s],
  ['MobileMoreMenu secondary items', /MobileMoreMenu[^}]*\(.*secondaryNavItems/s],
  ['PAGE_LABEL notifications', /'\/student\/notifications':/],
  ['PAGE_LABEL profile', /'\/student\/profile':/],
  ['allowedNotApplied profile', /allowedNotApplied.*?\/student\/profile/],
  ['allowedUnapproved profile', /allowedUnapproved.*?\/student\/profile/],
  ['allowedPrefixes notifications', /allowedPrefixes.*?\/student\/notifications/],
  ['allowedPrefixes profile', /allowedPrefixes.*?\/student\/profile/],
  ['allowedPrefixes payment', /allowedPrefixes.*?\/student\/payment/],
  ['allowedPrefixes application-status', /allowedPrefixes.*?\/student\/application-status/],
  ['StyledLink notifications', /StyledLink[^>]*to={['"]\/student\/notifications['"]}/],
  ['StyledLink profile', /StyledLink[^>]*to={['"]\/student\/profile['"]}/],
  ['StyledLink payment', /StyledLink[^>]*to={['"]\/student\/payment['"]}/],
  ['StyledLink application-status', /StyledLink[^>]*to={['"]\/student\/application-status['"]}/],
  ['Logout button in More dropdown', /Logout[^<]*<\/button>/],
]

console.log('STUDENTLAYOUT SRC CHECKS (new layout)')
console.log('length:', src.length)
console.log('')
checks.forEach(([name, re]) => {
  const hit = re.test(src)
  console.log((hit ? 'FOUND ' : 'absent ') + name)
})

// Also check top-level primaryNavItems list shape
const primaryMatch = src.match(/const primaryNavItems = \[[\s\S]*?\n\]/)
console.log('\nprimaryNavItems block:')
console.log(primaryMatch ? primaryMatch[0] : 'NOT FOUND')
