import prisma from '../../../lib/prisma'

export default async function handler(req, res) {
  // admin-only in production; demo returns all subscriptions
  const subs = await prisma.subscription.findMany({ orderBy: { createdAt: 'desc' } })
  res.json({ ok: true, subscriptions: subs })
}
