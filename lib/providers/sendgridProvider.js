// SendGrid provider wrapper. Uses SENDGRID_API_KEY env var.

let mail = null
try {
  mail = require('@sendgrid/mail')
  if (process.env.SENDGRID_API_KEY) {
    mail.setApiKey(process.env.SENDGRID_API_KEY)
  }
} catch (e) {
  // package not installed or key not present
}

export async function createMailbox(userId) {
  // SendGrid doesn't create mailboxes; typically you'd configure a domain and use distributed mailboxes.
  // For demo we return a placeholder and rely on SendGrid for sending.
  if (!process.env.SENDGRID_API_KEY) throw new Error('SendGrid not configured')
  const email = `user${Date.now()}@${process.env.SENDGRID_DOMAIN || 'harsha-mail.test'}`
  return { id: `sg_${Date.now()}`, email, userId, createdAt: new Date().toISOString() }
}

export async function sendEmail(from, to, subject, text) {
  if (!mail) throw new Error('SendGrid not configured')
  const msg = { to, from, subject, text }
  await mail.send(msg)
  return { ok: true }
}
