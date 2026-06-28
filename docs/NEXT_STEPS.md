# Next steps applied: A, B, C

I implemented the client-side Razorpay checkout modal (A), NextAuth-based authentication with a credentials provider and session protection for admin/user APIs (B), and a Bull-based background worker for provisioning and retry logic with a worker script and queued jobs (C).

Important env variables to add to .env:
- NEXTAUTH_SECRET=change-me
- NEXTAUTH_URL=http://localhost:3000
- REDIS_URL=redis://127.0.0.1:6379

Run the worker locally:
- npm run worker

Notes:
- Worker uses Redis; start a Redis server or run locally with Docker: `docker run -p 6379:6379 redis`
- The Credentials sign-in is simple for demo: enter an email to sign in. In production, use secure auth and verification flows.
