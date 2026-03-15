# Jewellery Shop Web Application

A full-stack digital jewellery showcase and inquiry platform with premium UI.

## Features

- Modern React + Tailwind responsive UI
- Jewellery category browsing
- Design cards with image, name, price, and description
- Wishlist / like functionality
- Customer chat with shop owner with selected design attached
- Order / inquiry request form tied to selected design
- Admin panel to add new designs and manage inquiry status
- User login/register and admin login with JWT auth
- OTP login (email/phone) and OTP password reset for users
- MongoDB-powered backend APIs

## Tech Stack

- Frontend: React.js + Vite + Tailwind CSS
- Backend: Node.js + Express.js
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt + OTP
- Image storage: Cloudinary-ready API support (optional)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Env files:

- `server/.env`
- `client/.env`

3. Start MongoDB locally and update `MONGO_URI` in `server/.env` if needed.

4. Seed sample jewellery data:

```bash
npm run seed -w server
```

5. Run frontend + backend together:

```bash
npm run dev
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:5000](http://localhost:5000)

## Default Admin Login

- Email: `admin@jewelleryshop.com`
- Password: `Admin@12345`

## Auth + OTP Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/admin/login`
- `POST /api/auth/otp/request` (purpose: `login` or `reset`, channel: `email` or `phone`)
- `POST /api/auth/otp/verify-login`
- `POST /api/auth/password/reset`

In development mode, OTP request returns `devOtp` for testing.