const crypto = require('crypto')
import prisma from '../../lib/prisma'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end('Method Not Allowed')

  const secret = process.env.RAZORPAY_KEY_SECRET || ''
  const signature = req.headers['x-razorpay-signature']
  const body = await buffer(req)

  const expected = crypto.createHmac('sha256', secret).update(body).digest('hex')
  if (signature !== expected) {
    console.warn('Invalid razorpay signature')
    return res.status(400).json({ ok: false, msg: 'invalid signature' })
  }

  const event = JSON.parse(body.toString())
  console.log('razorpay webhook event:', event.event)

  try {
    // Handle common events and map them to our Subscription model
    if (event.event && event.payload) {
      // subscription events
      if (event.payload.subscription && event.payload.subscription.entity) {
        const subEntity = event.payload.subscription.entity
        const providerId = subEntity.id
        const status = subEntity.status || event.event
        // update our subscription record if present
        await prisma.subscription.updateMany({ where: { provider: 'razorpay', providerId }, data: { status } }).catch(() => {})
      }

      // invoice or payment events
      if (event.payload && event.payload.payment && event.payload.payment.entity) {
        const payment = event.payload.payment.entity
        // order_id for payments is in payment.order_id
        const orderId = payment.order_id
        if (orderId) {
          await prisma.subscription.updateMany({ where: { provider: 'razorpay', providerId: orderId }, data: { status: 'paid' } }).catch(() => {})
        }
      }
    }
    res.json({ ok: true })
  } catch (err) {
    console.error('webhook processing error', err)
    res.status(500).json({ ok: false, error: err.message })
  }
}

function buffer(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}
