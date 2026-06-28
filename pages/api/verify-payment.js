const crypto = require('crypto')
import prisma from '../../lib/prisma'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' })
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body
  const secret = process.env.RAZORPAY_KEY_SECRET || ''
  const generated_signature = crypto.createHmac('sha256', secret).update(razorpay_order_id + '|' + razorpay_payment_id).digest('hex')
  if (generated_signature !== razorpay_signature) {
    console.warn('Payment signature mismatch', { generated_signature, razorpay_signature })
    return res.status(400).json({ ok: false, error: 'invalid_signature' })
  }

  try {
    // mark subscription paid if there's a record with providerId == order_id
    await prisma.subscription.updateMany({ where: { provider: 'razorpay', providerId: razorpay_order_id }, data: { status: 'paid' } })
    // create a payment record or store details as needed (omitted for brevity)
    res.json({ ok: true })
  } catch (err) {
    console.error('verify payment error', err)
    res.status(500).json({ ok: false, error: err.message })
  }
}
