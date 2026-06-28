import { getServerSession } from 'next-auth/next'
import authOptions from '../../pages/api/auth/[...nextauth]'

export async function requireAdmin(req, res) {
  const session = await getServerSession(req, res, authOptions)
  if (!session || !session.user || !session.user.isAdmin) {
    res.status(403).json({ error: 'admin_required' })
    return null
  }
  return session
}

export async function requireUser(req, res) {
  const session = await getServerSession(req, res, authOptions)
  if (!session || !session.user) {
    res.status(401).json({ error: 'auth_required' })
    return null
  }
  return session
}
