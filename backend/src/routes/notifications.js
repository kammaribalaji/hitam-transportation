import { Router } from 'express'
import { notificationService } from '../services/notificationService.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const notifications = notificationService.getAll(req.user)
    res.json(notifications || [])
  } catch (err) {
    res.status(500).json({ message: err?.message || 'Server error' })
  }
})

router.put('/mark-all-read', async (req, res) => {
  try {
    await notificationService.markAllRead(req.user)
    res.json({ ok: true })
  } catch (err) {
    res.status(500).json({ message: err?.message || 'Server error' })
  }
})

export default router
