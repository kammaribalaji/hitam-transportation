'use strict'
const http = require('http')

function request (options, body) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => resolve({ status: res.statusCode, body: data }))
    })
    req.on('error', reject)
    req.setHeader && req.setHeader('Content-Type', 'application/json')
    if (body) req.write(JSON.stringify(body))
    req.end()
  })
}

async function run () {
  const loginBody = JSON.stringify({ rollNumber: 'ADMIN001', password: 'hitam123' })
  const login = await request({ hostname: 'localhost', port: 5000, path: '/api/auth/login', method: 'POST' }, loginBody)
  const loginData = JSON.parse(login.body)
  console.log('LOGIN STATUS:', login.status)
  console.log('TOKEN:', loginData.token ? loginData.token.slice(0, 20) + '...' : 'MISSING')

  const token = loginData.token
  const notifications = await request({ hostname: 'localhost', port: 5000, path: '/api/notifications', method: 'GET', headers: { Authorization: 'Bearer ' + token } })
  console.log('NOTIFICATIONS STATUS:', notifications.status)
  console.log('NOTIFICATIONS BODY:', notifications.body.slice(0, 400))

  const markRead = await request({ hostname: 'localhost', port: 5000, path: '/api/notifications/mark-all-read', method: 'PUT', headers: { Authorization: 'Bearer ' + token } })
  console.log('MARK-ALL-READ STATUS:', markRead.status)
  console.log('MARK-ALL-READ BODY:', markRead.body)
}

run().catch((err) => { console.error('TEST FAILED:', err.message) })
