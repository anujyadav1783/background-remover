# OneClickBG — AI Background Remover SaaS

Production-ready full-stack AI background remover platform.

## Tech Stack

### Frontend
- React + TypeScript (Vite)
- Tailwind CSS
- Framer Motion
- React Router DOM
- React Dropzone / React Compare Image

### Backend
- Node.js + Express + TypeScript
- Cloudinary (image hosting)
- Supabase (auth + database)
- Razorpay (payments)
- n8n (AI webhook integration)

## Setup

### 1. Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Run the SQL in `backend/supabase-schema.sql` in the SQL Editor
3. Enable Google Auth in Auth → Providers → Google
4. Copy the URL and anon/service keys

### 2. Cloudinary
1. Create an account at [cloudinary.com](https://cloudinary.com)
2. Copy cloud name, API key, and API secret

### 3. Razorpay
1. Create an account at [razorpay.com](https://razorpay.com)
2. Copy Key ID and Key Secret (use test keys for dev)

### 4. n8n (optional)
1. Set up an n8n workflow with a Webhook trigger
2. Connect it to a background removal API (Remove.bg, Clipdrop, etc.)
3. Return `{ processedImageUrl: "https://..." }`

### 5. Backend
```bash
cd backend
cp .env.example .env    # Fill in all keys
npm install
npm run dev
```

### 6. Frontend
```bash
cd frontend
cp .env.example .env    # Fill in Supabase keys
npm install
npm run dev
```

### (Optional) Run both with one command
```bash
cd ..
npm install
npm run dev
```

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | /api/health | No | Health check |
| POST | /api/upload | Yes | Upload image to Cloudinary |
| POST | /api/remove-background | Yes | Trigger BG removal via n8n |
| GET | /api/user/dashboard | Yes | Get credits, images, payments |
| POST | /api/payment/create-order | Yes | Create Razorpay order |
| POST | /api/payment/verify | Yes | Verify payment signature |
| POST | /api/payment/webhook | No | Razorpay webhook |

## Pricing

| Plan | Price | Credits |
|------|-------|---------|
| Free | ₹0 | 5/day |
| Pro | ₹499/mo | Unlimited |
| Business | ₹1,999/mo | Unlimited + API |
| 50 Pack | ₹199 | 50 |
| 100 Pack | ₹349 | 100 |
| 500 Pack | ₹1,499 | 500 |

## Deployment

Frontend can be deployed to Vercel/Netlify. Backend to Railway/Render.

Set environment variables in your hosting platform's dashboard.
