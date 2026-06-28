import { useEffect, useState } from 'react'

export default function SubscriptionsPage() {
  const [subs, setSubs] = useState([])
  useEffect(() => { fetchSubscriptions() }, [])
  async function fetchSubscriptions() {
    const res = await fetch('/api/my-subscriptions')
    const data = await res.json()
    setSubs(data.subscriptions || [])
  }
  return (
    <div style={{fontFamily:'system-ui',padding:40}}>
      <h1>My Subscriptions</h1>
      {subs.length === 0 && <p>No subscriptions yet.</p>}
      <ul>
        {subs.map(s => (
          <li key={s.id}>{s.plan} — {s.status} — providerId: {s.providerId}</li>
        ))}
      </ul>
    </div>
  )
}
