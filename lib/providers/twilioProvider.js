// Twilio provider wrapper. Uses TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN from env.
// If keys are not present, this module throws so callers can fall back to the mock provider.

let client = null
try {
  const twilio = require('twilio')
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  }
} catch (e) {
  // twilio not installed or env not set; callers should fallback
}

export async function provisionPhoneNumber(userId) {
  if (!client) throw new Error('Twilio client not configured')
  // This example purchases a number in IN; adjust params as needed
  const number = await client.incomingPhoneNumbers.create({
    phoneNumber: process.env.TWILIO_PHONE_NUMBER || '+919990000000'
  })
  return { id: number.sid, phone: number.phoneNumber, createdAt: new Date().toISOString(), userId }
}

export async function sendSMS(from, to, body) {
  if (!client) throw new Error('Twilio client not configured')
  const msg = await client.messages.create({ from: process.env.TWILIO_PHONE_NUMBER, to, body })
  return msg
}
