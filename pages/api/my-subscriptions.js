import prisma from '../../lib/prisma'

export default async function handler(req, res) {
  // simple endpoint to return subscriptions for a user (demo)
  const userId = req.query.userId || 'demo'
  const subs = await prisma.subscription.findMany({ where: { userId } })
  res.json({ ok: true, subscriptions: subs })
}
