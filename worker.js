import Queue from 'bull'
import prisma from '../lib/prisma'
import * as mock from './lib/providers/mockProvider'
import * as twilioProv from './lib/providers/twilioProvider'
import * as sendgridProv from './lib/providers/sendgridProvider'

// Worker script for processing provisioning jobs
// Requires REDIS_URL env var

const REDIS_URL = process.env.REDIS_URL || 'redis://127.0.0.1:6379'
const provisionQueue = new Queue('provision', REDIS_URL)

console.log('Worker started: listening to provision queue...')

provisionQueue.process(async (job, done) => {
  try {
    const { type, userId, requestId } = job.data
    console.log('Processing provision job', job.id, type, userId)
    const useReal = process.env.USE_REAL_PROVIDERS === '1'
    let result = null
    if (type === 'phone') {
      if (useReal) result = await twilioProv.provisionPhoneNumber(userId)
      else result = await mock.provisionPhoneNumber(userId)
    } else if (type === 'email') {
      if (useReal) result = await sendgridProv.createMailbox(userId)
      else result = await mock.createMailbox(userId)
    } else {
      throw new Error('unknown provision type')
    }

    // persist provision record
    await prisma.provision.create({ data: {
      userId: userId || 'demo', type, value: type === 'phone' ? result.phone || result : result.email || result, status: 'completed', provider: useReal ? (type === 'phone' ? 'twilio' : 'sendgrid') : 'mock', providerId: result.id || null
    }})

    done(null, { ok: true, result })
  } catch (err) {
    console.error('provision job error', err)
    // retry logic: Bull will handle retries if configured when job added
    done(err)
  }
})

// keep process alive
process.on('uncaughtException', (err) => {
  console.error('uncaughtException', err)
})

process.on('unhandledRejection', (err) => {
  console.error('unhandledRejection', err)
})
