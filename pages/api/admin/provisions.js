import { getServerSession } from 'next-auth/next'
import authOptions from '../auth/[...nextauth]'
import prisma from '../../../lib/prisma'

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions)
  if (!session || !session.user || !session.user.isAdmin) return res.status(403).json({ error: 'admin_required' })
  // expose mock provisions for admin demo
  const phones = []
  const emails = []
  try {
    const provs = await prisma.provision.findMany({ orderBy: { createdAt: 'desc' } })
    for (const p of provs) {
      if (p.type === 'phone') phones.push(p)
      else emails.push(p)
    }
  } catch (e) {
    console.error('admin provisions fetch error', e)
  }
  res.json({ ok: true, phones, emails })
}
