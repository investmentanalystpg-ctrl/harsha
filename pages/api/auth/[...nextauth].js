import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import prisma from '../../../lib/prisma'

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' }
      },
      async authorize(credentials, req) {
        if (!credentials?.email) return null
        // Simple credential flow for demo: upsert user by email
        const email = credentials.email.toLowerCase()
        const user = await prisma.user.upsert({
          where: { email },
          update: {},
          create: { email }
        })
        return { id: user.id, email: user.email }
      }
    })
  ],
  session: { strategy: 'jwt' },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token?.id) session.user.id = token.id
      // fetch isAdmin from DB to attach to session
      try {
        const u = await prisma.user.findUnique({ where: { id: token.id } })
        session.user.isAdmin = !!u?.isAdmin
      } catch (e) {
        session.user.isAdmin = false
      }
      return session
    }
  },
  secret: process.env.NEXTAUTH_SECRET || 'change-me'
})
