import Queue from 'bull'
import prisma from '../../lib/prisma'
import { store as mockStore } from '../../lib/providers/mockProvider'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' })
  const { type, userId } = req.body
  if (!type) return res.status(400).json({ error: 'missing type' })

  const REDIS_URL = process.env.REDIS_URL || 'redis://127.0.0.1:6379'
  const provisionQueue = new Queue('provision', REDIS_URL)

  try {
    const job = await provisionQueue.add({ type, userId }, { attempts: 3, backoff: 5000 })
    // create a pending Provision record so admin can see it
    const prov = await prisma.provision.create({ data: { userId: userId || 'demo', type, value: '', status: 'pending' } })
    res.json({ ok: true, jobId: job.id, provision: prov })
  } catch (err) {
    console.error('enqueue provision error', err)
    res.status(500).json({ error: err.message })
  }
}
