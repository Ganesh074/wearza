# Wearza 👗 — Premium Fashion E-commerce Website

Full-stack MERN project (MongoDB, Express, React, Node) with a premium UI
and real e-commerce features: auth, cart, checkout, orders, forgot/reset
password, and an admin dashboard.

## 🚀 Setup

### 1. Backend
```bash
cd backend
npm install
```
- Copy `.env.example` → `.env` and fill in:
  - `MONGO_URI` (from MongoDB Atlas)
  - `JWT_SECRET` (any random text)
  - `CLIENT_URL=http://localhost:5173`
```bash
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Open the link shown (usually `http://localhost:5173`).

---

## 🆕 What's New in This Update

### 1. Forgot / Reset Password
- Go to Login → "Forgot password?"
- Enter your email → backend generates a secure, time-limited reset token
- Since this is a learning project (no real email account needed), it uses
  **Ethereal** — a free fake inbox. The response includes a `previewUrl`
  link shown right on the page — click it to "read" the reset email
  and copy the reset link from there.
- Reset link format: `/reset-password/:token` — expires in 30 minutes.
- ⚠️ To send REAL emails later (e.g. via Gmail or SendGrid), you'd swap
  the transporter config in `backend/utils/sendEmail.js`.

### 2. Admin Dashboard (`/admin`)
- Visible only to logged-in admins (protected by `AdminRoute`)
- Table of all products with Edit ✏️ and Delete 🗑️ buttons
- "Add Product" opens a form modal — no more Thunder Client needed!
- Access it via the account dropdown (top-right, after logging in as admin)

### 3. My Orders (`/my-orders`)
- Logged-in users can see their full order history with status
  (Processing / Shipped / Delivered / Cancelled)
- Access it via the account dropdown

### 4. Interactive Navbar
- Sticky navbar that turns solid on scroll
- Animated search bar
- Account dropdown (My Orders / Admin Dashboard / Logout)
- Mobile slide-in menu

---

## 🧪 How to Become an Admin (for testing)
1. Register a normal account
2. In MongoDB Atlas → Browse Collections → `users` → edit your user →
   set `isAdmin: true`
3. Log out and log back in (so your login token refreshes with admin rights)
4. You'll now see "Admin Dashboard" in your account dropdown

## 🎯 Ideas for What's Next
- Order status updates from the Admin Dashboard (mark Shipped/Delivered)
- Real coupon/discount system
- Product image gallery (multiple images per product)
- Wishlist saved to your account (currently the heart icon is visual only)
- Deploy live: backend → Render, frontend → Netlify/Vercel
