A short scaffold for the Harsha Website Maker (MVP).

Development steps

1) Install dependencies

   npm install

2) Create database and run prisma migrations (SQLite dev)
   npx prisma migrate dev --name init

3) Run dev server
   npm run dev

Environment: copy .env.example to .env and set values. Use Razorpay test keys for webhook testing.

Notes
- The mock provider returns fake phone/email values. To enable real Twilio/SendGrid, implement lib/providers/twilioProvider.js and lib/providers/sendgridProvider.js and wire by env var.
- The webhook handler verifies Razorpay signatures. Configure Razorpay webhook to point at /api/razorpay-webhook when using ngrok or deployed URL.
