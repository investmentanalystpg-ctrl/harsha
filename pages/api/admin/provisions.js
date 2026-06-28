import prisma from '../../../lib/prisma'
import * as mock from '../../../lib/providers/mockProvider'

export default async function handler(req, res) {
  // expose mock provisions for admin demo
  const phones = mock.store?.phones ? Object.values(mock.store.phones) : []
  const emails = mock.store?.emails ? Object.values(mock.store.emails) : []
  res.json({ ok: true, phones, emails })
}
