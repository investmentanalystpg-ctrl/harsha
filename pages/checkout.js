import Head from 'next/head'
import { useState } from 'react'

export default function Checkout() {
  const [loading, setLoading] = useState(false)
  const [order, setOrder] = useState(null)
  const handleCheckout = async () => {
    setLoading(true)
    const res = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan: 'monthly', userEmail: 'demo@harsha.test' }) })
    const data = await res.json()
    setOrder(data)
    setLoading(false)
  }

  return (
    <div style={{fontFamily:'system-ui',padding:40}}>
      <Head><title>Checkout - Harsha</title></Head>
      <h1>Checkout (Demo)</h1>
      <p>Website making: ₹200, Domain: ₹200, Hosting: ₹100 → Total ₹500 (initial)</p>
      <button onClick={handleCheckout} disabled={loading}>{loading ? 'Creating...' : 'Pay with Razorpay (test)'}</button>
      {order && (
        <pre style={{marginTop:20}}>{JSON.stringify(order, null, 2)}</pre>
      )}
    </div>
  )
}
