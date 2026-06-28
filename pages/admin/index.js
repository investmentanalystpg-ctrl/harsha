import { useEffect, useState } from 'react'

export default function AdminDashboard() {
  const [subs, setSubs] = useState([])
  const [provs, setProvs] = useState({ phones: [], emails: [] })

  useEffect(() => { fetchData() }, [])
  async function fetchData() {
    const s = await (await fetch('/api/admin/subscriptions')).json()
    const p = await (await fetch('/api/admin/provisions')).json()
    setSubs(s.subscriptions || [])
    setProvs(p)
  }

  return (
    <div style={{fontFamily:'system-ui',padding:40}}>
      <h1>Admin Dashboard</h1>
      <section>
        <h2>Subscriptions</h2>
        <ul>
          {subs.map(s => (
            <li key={s.id}>{s.userId} — {s.plan} — {s.status} — {s.providerId}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Provisions (mock)</h2>
        <h3>Phones</h3>
        <ul>{provs.phones.map(p => <li key={p.id}>{p.userId} — {p.phone}</li>)}</ul>
        <h3>Emails</h3>
        <ul>{provs.emails.map(e => <li key={e.id}>{e.userId} — {e.email}</li>)}</ul>
      </section>
    </div>
  )
}
