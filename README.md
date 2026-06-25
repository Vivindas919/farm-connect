# FarmConnect

FarmConnect is a full-stack marketplace web application for farmers, buyers, and an admin dashboard.

## Features

- Farmer registration and login
- Buyer registration and login
- Farmers can add, edit, and delete crop/product listings
- Buyers can search products, add to cart, and place orders
- Admin dashboard to manage users and products
- Product image upload via file upload
- Order history and user profiles
- Responsive UI
- JWT authentication with MongoDB backend

## Project Structure

- `backend/` - Express server, API routes, MongoDB models, JWT auth
- `frontend/` - React app powered by Vite, pages, components, API client

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your MongoDB URI and JWT secret.

```env
MONGO_URI=mongodb://localhost:27017/farmconnect
JWT_SECRET=your_jwt_secret
PORT=5000
```

Run backend:

```bash
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

### Notes

- Ensure MongoDB is running locally or update `MONGO_URI` to a cloud MongoDB connection.
- Backend listens on `http://localhost:5000` by default.
- Frontend runs on `http://localhost:5173` and proxies API requests to the backend.
