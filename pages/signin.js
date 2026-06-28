import { signIn, signOut, useSession } from 'next-auth/react'
import { useState } from 'react'

export default function SignIn() {
  const { data: session } = useSession()
  const [email, setEmail] = useState('')

  if (session) return (
    <div style={{fontFamily:'system-ui',padding:40}}>
      <p>Signed in as {session.user.email}</p>
      <button onClick={() => signOut()}>Sign out</button>
    </div>
  )

  return (
    <div style={{fontFamily:'system-ui',padding:40}}>
      <h1>Sign in (Demo)</h1>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email@example.com" />
      <button onClick={() => signIn('credentials', { email })}>Sign in</button>
    </div>
  )
}
