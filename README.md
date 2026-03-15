# Supreme Fitness

### This repository contains the backend code of the supreme fitness web application.

## Deploy On Vercel

1. Push this backend folder to a GitHub repository.
2. In Vercel, import the repository.
3. Set these Environment Variables in Vercel Project Settings:

- `MONGO_URI`
- `JWT_SECRET`
- `EMAIL_USER`
- `EMAIL_PASS`
- `STRIPE_SECRET_KEY`
- `FRONTEND_URL` (your deployed frontend URL)
- `FRONTEND_URL_2` (optional second frontend URL)

4. Deploy with default settings. Vercel will use `vercel.json` and route all requests through `api/index.js`.

## Local Run

```bash
npm install
npm run dev
```