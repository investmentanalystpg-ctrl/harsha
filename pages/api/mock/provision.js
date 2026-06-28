import * as mock from '../../../lib/providers/mockProvider'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error:'Method Not Allowed'})
  const {type, userId} = req.body
  if (!type || !userId) return res.status(400).json({error:'missing params'})

  if (type === 'phone') {
    const phone = await mock.provisionPhoneNumber(userId)
    return res.json({ok:true, phone})
  }
  if (type === 'email') {
    const email = await mock.createMailbox(userId)
    return res.json({ok:true, email})
  }
  res.status(400).json({error:'unknown type'})
}
