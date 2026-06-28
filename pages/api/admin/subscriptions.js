import { getServerSession } from 'next-auth/next'
import authOptions from '../auth/[...nextauth]'
import prisma from '../../../lib/prisma'

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions)
  if (!session || !session.user || !session.user.isAdmin) return res.status(403).json({ error: 'admin_required' })
  const subs = await prisma.subscription.findMany({ orderBy: { createdAt: 'desc' } })
  res.json({ ok: true, subscriptions: subs })
}
