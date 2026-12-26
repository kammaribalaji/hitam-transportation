const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const PORT = 5174
const DIST = path.resolve(__dirname, 'dist')

const MOCKS = {
  '/api/auth/me': JSON.stringify({
    status: 200,
    data: {
      user: {
        id: 'S1001',
        name: 'Test Student',
        rollNumber: '24E51A0557',
        email: 'student@hitam.test',
        phone: '9876543210',
        address: 'Hostel Block A, Room 204',
        role: 'STUDENT',
        status: 'ACTIVE',
        hasSubmittedApplication: true,
        isApplicationApproved: true,
        applicationStatus: 'APPROVED',
        transportFeePaid: true,
        isPaidStudent: true,
        avatarInitial: 'T',
      },
    },
  }),
  '/api/bookings/my': JSON.stringify({
    status: 200,
    data: {
      routeId: '15',
      seatNumber: 12,
      paymentStatus: 'PAID',
      busNumber: 'TS 09 UB 1315',
      routeName: 'Main Gate → Campus',
      validityPeriod: 'Valid for 2026-27 academic year',
      feeAmount: 28000,
      amountPaid: 28000,
      qrCodeData: 'HITAM-PASS-24E51A0557-S12',
    },
  }),
  '/api/notifications': JSON.stringify({ status: 200, data: [] }),
  '/api/routes': JSON.stringify({
    status: 200,
    data: {
      routes: [
        {
          routeId: '15',
          routeName: 'Main Gate → Campus',
          originStop: { name: 'Main Gate' },
          destinationStop: { name: 'Campus' },
          feeAmount: 28000,
        },
      ],
    },
  }),
  '/api/routes/15/stops': JSON.stringify({
    status: 200,
    data: {
      stops: [
        { name: 'Main Gate', stopOrder: 1 },
        { name: 'Library', stopOrder: 2 },
        { name: 'Campus', stopOrder: 3 },
      ],
    },
  }),
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  if (url.pathname.startsWith('/api/')) {
    const mock = MOCKS[url.pathname]
    if (mock) {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      return res.end(mock)
    }
    res.writeHead(404, { 'Content-Type': 'application/json' })
    return res.end(JSON.stringify({ error: 'no mock' }))
  }

  let filePath = path.join(DIST, url.pathname === '/' ? 'index.html' : url.pathname)
  const ext = path.extname(filePath)
  const mime = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
  } [ext] || 'application/octet-stream'

  fs.readFile(filePath, (err, buf) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' })
      return res.end('not found')
    }
    res.writeHead(200, { 'Content-Type': mime })
    res.end(buf)
  })
})

server.listen(PORT, () => {
  console.log(`mock server on http://localhost:${PORT}`)
})
