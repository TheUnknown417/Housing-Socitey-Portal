# Society Management System - Backend

A complete backend boilerplate for the Society Management System built with Node.js, Express, and MongoDB.

## Features

- Express.js server with ES modules
- MongoDB connection using Mongoose
- JWT authentication
- Password hashing with bcrypt
- User model with role-based access (resident/admin/security)
- RESTful API structure
- Error handling middleware
- CORS enabled
- Request logging with Morgan

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory and copy the contents from `.env.example`:
```bash
cp .env.example .env
```

3. Update the `.env` file with your MongoDB connection string and JWT secret.

## Running the Server

### Development mode:
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000` (or the PORT specified in your `.env` file).

## API Routes

### Test Route
- `GET /api/test` - Returns `{ message: "Backend is working" }`

### Authentication Routes
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

## Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   └── auth.controller.js # Auth logic
├── middleware/
│   └── auth.middleware.js # JWT authentication & authorization
├── models/
│   └── User.model.js      # User schema
├── routes/
│   ├── auth.routes.js     # Auth routes
│   └── test.routes.js     # Test route
├── utils/                 # Utility functions (empty for now)
├── server.js              # Express app entry point
├── package.json
└── .env.example
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - JWT token expiration time

## User Model

The User model includes:
- `name` - User's full name
- `email` - Unique email address
- `password` - Hashed password
- `role` - User role (resident/admin/security)
- `houseNumber` - House/apartment number
- `phone` - Phone number
- `documents` - Array of document references
- `timestamps` - Created and updated timestamps

## Authentication

JWT tokens are used for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_token>
```

Use the `protect` middleware to protect routes and `authorize` middleware for role-based access control.








