# Harsha - Website Maker (MVP)

This repository is an MVP scaffold for a Website Maker product (domain + hosting + AI chat + subscriptions).

What is included
- Next.js minimal scaffold
- Razorpay test-mode subscription webhook handler (API route)
- Mock providers for phone and email (switchable to Twilio/SendGrid)
- Prisma schema for users, sites, subscriptions, and consents (SQLite for dev)
- Example env file and README with setup instructions

Important notes
- This is a starter scaffold. Real integrations (Twilio, SendGrid, Razorpay live keys) require provisioning and billing.
- Implemented consent flows must be reviewed for legal compliance (GDPR, Indian regulations).

Getting started (development)
1. Copy .env.example to .env and set keys (Razorpay test keys can be used)
2. npm install
3. npx prisma migrate dev --name init
4. npm run dev

Files added: basic landing, dashboard placeholder, checkout webhook, mock providers, and README with setup.
