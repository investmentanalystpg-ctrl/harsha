const Razorpay = require('razorpay')
import prisma from '../../lib/prisma'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' })

  const { plan = 'monthly', userEmail } = req.body
  const key_id = process.env.RAZORPAY_KEY_ID
  const key_secret = process.env.RAZORPAY_KEY_SECRET
  if (!key_id || !key_secret) return res.status(500).json({ error: 'Razorpay keys not configured' })

  const razorpay = new Razorpay({ key_id, key_secret })

  // pricing: website 200 + domain 200 + hosting 100 = ₹500 initial charge
  const amountINR = 500
  const amountPaise = amountINR * 100

  try {
    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`,
      notes: { plan }
    })

    // ensure user exists; for demo we upsert by email
    let user = null
    if (userEmail) {
      user = await prisma.user.upsert({
        where: { email: userEmail },
        update: {},
        create: { email: userEmail, name: 'Demo User' }
      })
    } else {
      user = await prisma.user.upsert({ where: { id: 'demo' }, update: {}, create: { id: 'demo', email: 'demo@harsha.test' } })
    }

    // save subscription record (initial state)
    const sub = await prisma.subscription.create({
      data: {
        userId: user.id,
        provider: 'razorpay',
        providerId: order.id,
        status: 'created',
        plan
      }
    })

    res.json({ ok: true, order, key_id, subscription: sub })
  } catch (err) {
    console.error('subscribe error', err)
    res.status(500).json({ error: err.message })
  }
}
