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
        department: 'CSE',
        year: '2nd Year',
        assignedRouteId: '15',
        assignedBusNumber: 'TS 09 UB 1315',
        boardingPoint: 'Campus Gate',
        feePaidAmount: 500,
        feeBalance: 0,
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
    },
  }),
  '/api/notifications': JSON.stringify({ status: 200, data: [] }),
  '/api/routes': JSON.stringify({
    status: 200,
    data: [{ id: '15', name: 'Route 15 - Ghat Road to HITAM Campus', busNumber: 'TS 09 UB 1315', pickupPoint: 'Campus Gate', reportingTime: '07:00 AM' }],
  }),
  '/api/routes/15/stops': JSON.stringify({
    status: 200,
    data: { stops: [{ id: '1', name: 'Campus Gate', latitude: 17.5953257, longitude: 78.4530613, stopTime: '07:00 AM', stopOrder: 1 }] },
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
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' })
    return res.end('not found')
  }
  const ext = path.extname(filePath)
  const mime = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
  } [ext] || 'application/octet-stream'
  res.writeHead(200, { 'Content-Type': mime })
  fs.createReadStream(filePath).pipe(res)
})

server.listen(PORT, () => {
  console.log(`dev-mock on http://localhost:${PORT}`)
})
