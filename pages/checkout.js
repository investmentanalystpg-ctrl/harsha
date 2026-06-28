import { useEffect, useState } from 'react'

export default function Checkout() {
  const [loading, setLoading] = useState(false)
  const [orderData, setOrderData] = useState(null)

  useEffect(() => {
    // load razorpay script when component mounts
    const id = 'razorpay-script'
    if (!document.getElementById(id)) {
      const s = document.createElement('script')
      s.id = id
      s.src = 'https://checkout.razorpay.com/v1/checkout.js'
      document.body.appendChild(s)
    }
  }, [])

  async function handleCheckout() {
    setLoading(true)
    const res = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan: 'monthly', userEmail: 'demo@harsha.test' }) })
    const data = await res.json()
    setOrderData(data)
    setLoading(false)

    if (data?.order && data.key_id) {
      const options = {
        key: data.key_id,
        amount: data.order.amount,
        currency: data.order.currency,
        name: 'Harsha Website',
        description: 'Website package',
        order_id: data.order.id,
        handler: async function (response) {
          // response contains razorpay_payment_id, razorpay_order_id, razorpay_signature
          const verifyRes = await fetch('/api/verify-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(response) })
          const verifyData = await verifyRes.json()
          if (verifyData.ok) {
            alert('Payment successful and verified')
            window.location.href = '/subscriptions'
          } else {
            alert('Payment verification failed')
          }
        }
      }
      const rzp = new window.Razorpay(options)
      rzp.open()
    }
  }

  return (
    <div style={{fontFamily:'system-ui',padding:40}}>
      <h1>Checkout (Demo)</h1>
      <p>Website making: ₹200, Domain: ₹200, Hosting: ₹100 → Total ₹500 (initial)</p>
      <button onClick={handleCheckout} disabled={loading}>{loading ? 'Creating...' : 'Pay with Razorpay (test)'}</button>
      {orderData && <pre style={{marginTop:20}}>{JSON.stringify(orderData, null, 2)}</pre>}
    </div>
  )
}
