# 👔 Wearza — Premium Men's Fashion E-commerce

A full-stack MERN e-commerce website for men's fashion — built as a hands-on
learning project covering authentication, cart & checkout, order management,
an admin dashboard, and a wishlist, wrapped in a premium black/gold UI.

![Tech](https://img.shields.io/badge/stack-MERN-black)
![Status](https://img.shields.io/badge/status-in%20development-yellow)

---

## ✨ Features

- 🔐 **Authentication** — JWT-based register/login, with secure password hashing
- 🔑 **Forgot / Reset Password** — real email-based flow (uses Ethereal test SMTP for dev)
- 🛍️ **Product Catalog** — browse by section (Shirts, Blazers, Jackets, Trousers), search, and paginated results (10 per page)
- ❤️ **Wishlist** — save products for later, from the product card or product page
- 🛒 **Cart & Checkout** — add to cart, adjust quantity/size, free-shipping progress bar, place orders
- 📦 **Order History** — logged-in users can view their past orders and status
- 🛠️ **Admin Dashboard** — protected route for admins to add/edit/delete products through a UI (no API tools needed)
- 📱 **Responsive UI** — mobile-friendly navbar with slide-in menu, sticky header, skeleton loaders

---

## 🧰 Tech Stack

**Frontend:** React (Vite), React Router, Tailwind CSS, Axios, Lucide Icons
**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Nodemailer
**Dev tools:** Nodemon, Thunder Client / Postman (for API testing)

---

## 📁 Project Structure

```
Wearza/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Route logic (products, users, orders)
│   ├── middleware/      # JWT auth + admin guard
│   ├── models/          # Mongoose schemas (Product, User, Order)
│   ├── routes/          # Express routes
│   ├── utils/           # Email sending (password reset)
│   └── server.js
│
└── frontend/
    └── src/
        ├── components/  # Navbar, Footer, ProductCard, route guards
        ├── context/     # Auth, Cart, Wishlist (global state)
        ├── pages/        # Home, Product, Cart, Wishlist, Checkout, Admin, etc.
        └── utils/api.js  # Axios instance
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (LTS version)
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### 1. Clone the repo
```bash
git clone https://github.com/<your-username>/wearza.git
cd wearza
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env   # then fill in the values below
npm run dev
```

**Backend `.env` variables:**
| Variable | Description |
|---|---|
| `MONGO_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Any random secret string |
| `PORT` | Defaults to `5000` |
| `CLIENT_URL` | Your frontend URL, e.g. `http://localhost:5173` |

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```
Visit `http://localhost:5173`

### 4. Make yourself an admin (to access the dashboard)
1. Register a normal account on the site
2. In MongoDB Atlas → Browse Collections → `users` → edit your user → set `isAdmin: true`
3. Log out and log back in

---

## 🔑 API Overview

| Method | Endpoint | Description | Protected |
|---|---|---|---|
| POST | `/api/users/register` | Create account | No |
| POST | `/api/users/login` | Login | No |
| POST | `/api/users/forgot-password` | Send reset link | No |
| PUT | `/api/users/reset-password/:token` | Reset password | No |
| GET | `/api/products` | List products (supports `?category&keyword&page&limit`) | No |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |
| POST | `/api/orders` | Place an order | Yes |
| GET | `/api/orders/myorders` | Get my order history | Yes |

---

## 🗺️ Roadmap

- [ ] Real coupon/discount system
- [ ] Multiple images per product (gallery view)
- [ ] Admin order status updates (mark Shipped/Delivered)
- [ ] Deploy live (Render + Vercel/Netlify)

---

## 📸 Screenshots
*(Add a few screenshots or a demo GIF here once your site is running — this
is one of the first things recruiters look at.)*

---

## 👤 Author

Built by **[Your Name]** as a full-stack development portfolio project.
[LinkedIn](#) · [Portfolio](#)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
