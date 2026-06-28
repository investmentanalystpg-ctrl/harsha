import crypto from 'crypto'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end('Method Not Allowed')

  const secret = process.env.RAZORPAY_KEY_SECRET || ''
  const signature = req.headers['x-razorpay-signature']
  const body = await buffer(req)

  const expected = crypto.createHmac('sha256', secret).update(body).digest('hex')
  if (signature !== expected) {
    console.warn('Invalid razorpay signature')
    return res.status(400).json({ok:false, msg:'invalid signature'})
  }

  const event = JSON.parse(body.toString())
  // handle relevant events
  switch (event.event) {
    case 'payment.captured':
      // TODO: mark invoice paid
      console.log('payment captured', event.payload)
      break
    case 'subscription.charged':
      console.log('subscription charged', event.payload)
      break
    default:
      console.log('razorpay event', event.event)
  }

  res.json({ok:true})
}

// helper to read raw body
function buffer(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}
