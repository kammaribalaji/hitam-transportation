import 'dotenv/config'
import { createServer, request as httpRequest } from 'node:http'
import { readFile } from 'node:fs/promises'

const PORT = 5199

const server = await import('./src/server.js')
const httpServer = createServer(server.default)

httpServer.listen(PORT, () => {
  console.log(`BOOTED ON ${PORT}`)
  run()
})

function json (body) {
  return new Promise((resolve, reject) => {
    let data = ''
    const req = httpRequest({
      hostname: 'localhost',
      port: PORT,
      path: '/api' + body.path,
      method: body.method,
      headers: { 'Content-Type': 'application/json', ...body.headers },
    }, (res) => {
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => {
        try { resolve(JSON.parse(data)) } catch { resolve(data) }
      })
    })
    req.on('error', reject)
    if (body.body) req.write(JSON.stringify(body.body))
    req.end()
  })
}

async function run () {
  try {
    const login = await json({ path: '/auth/login', method: 'POST', body: { rollNumber: 'ADMIN001', password: 'hitam123' } })
    console.log('LOGIN ADMIN001:', login?.token ? 'OK token=' + login.token.slice(0, 20) + '...' : JSON.stringify(login))
  } catch (err) {
    console.error('LOGIN ADMIN001 FAILED:', err?.message)
  }

  try {
    const login = await json({ path: '/auth/login', method: 'POST', body: { rollNumber: '24E51A0557', password: 'password123' } })
    console.log('LOGIN 24E51A0557:', login?.token ? 'OK token=' + login.token.slice(0, 20) + '...' : JSON.stringify(login))
  } catch (err) {
    console.error('LOGIN 24E51A0557 FAILED:', err?.message)
  }

  try {
    const login = await json({ path: '/auth/login', method: 'POST', body: { rollNumber: 'DRV012', password: 'hitam123' } })
    console.log('LOGIN DRV012:', login?.token ? 'OK token=' + login.token.slice(0, 20) + '...' : JSON.stringify(login))
  } catch (err) {
    console.error('LOGIN DRV012 FAILED:', err?.message)
  }

  console.log('DONE')
  httpServer.close()
}
