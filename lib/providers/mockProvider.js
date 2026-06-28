// small enhancement to existing mock provider: expose store so admin API can read it

export const store = {
  phones: {},
  emails: {}
}

export async function provisionPhoneNumber(userId) {
  const phone = `+91-99900${Math.floor(1000 + Math.random()*9000)}`
  const id = 'ph_' + Math.random().toString(36).slice(2,9)
  store.phones[id] = { id, userId: userId || 'demo', phone, createdAt: new Date().toISOString() }
  return store.phones[id]
}

export async function createMailbox(userId) {
  const email = `user${Math.floor(1000+Math.random()*9000)}@harsha-app.test`
  const id = 'em_' + Math.random().toString(36).slice(2,9)
  store.emails[id] = { id, userId: userId || 'demo', email, createdAt: new Date().toISOString() }
  return store.emails[id]
}

export async function sendEmail(from, to, subject, text) {
  // just log in dev
  console.log('MOCK SEND EMAIL', {from,to,subject,text})
  return { ok:true }
}
