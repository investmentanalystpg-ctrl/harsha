import { getServerSession } from 'next-auth/next'
import authOptions from '../auth/[...nextauth]'
import prisma from '../../lib/prisma'

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions)
  if (!session || !session.user) return res.status(401).json({ error: 'auth_required' })
  // return subscriptions for this user only
  const userId = session.user.id
  const subs = await prisma.subscription.findMany({ where: { userId } })
  res.json({ ok: true, subscriptions: subs })
}
