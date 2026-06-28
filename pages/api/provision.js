import prisma from '../../lib/prisma'
import * as mock from '../../lib/providers/mockProvider'
import * as twilioProv from '../../lib/providers/twilioProvider'
import * as sendgridProv from '../../lib/providers/sendgridProvider'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' })
  const { type, userId } = req.body
  if (!type) return res.status(400).json({ error: 'missing type' })

  const useReal = process.env.USE_REAL_PROVIDERS === '1'
  try {
    if (type === 'phone') {
      if (useReal) {
        const phone = await twilioProv.provisionPhoneNumber(userId)
        // persist a record so admin can view it
        await prisma.user.upsert({ where: { id: userId || 'demo' }, update: {}, create: { id: userId || 'demo', email: 'demo@harsha.test' } })
        await prisma.$executeRaw`INSERT INTO "_Provision" ("id","type","value","userId","createdAt") VALUES (${phone.id}, 'phone', ${phone.phone}, ${userId || 'demo'}, ${new Date().toISOString()})`
        return res.json({ ok: true, phone })
      } else {
        const phone = await mock.provisionPhoneNumber(userId)
        return res.json({ ok: true, phone })
      }
    }

    if (type === 'email') {
      if (useReal) {
        const mailbox = await sendgridProv.createMailbox(userId)
        return res.json({ ok: true, mailbox })
      } else {
        const mailbox = await mock.createMailbox(userId)
        return res.json({ ok: true, mailbox })
      }
    }

    res.status(400).json({ error: 'unknown type' })
  } catch (err) {
    console.error('provision error', err)
    res.status(500).json({ error: err.message })
  }
}
