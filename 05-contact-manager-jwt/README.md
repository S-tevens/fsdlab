# Experiment 5 - Contact Manager Backend (MongoDB + JWT Authentication)

**Course outcome:** 22CDL71.2 | **Tech:** Node.js, Express, MongoDB, Mongoose, bcryptjs, JWT

## Prerequisites
- Node.js LTS, Postman
- MongoDB Community Server running locally **or** a MongoDB Atlas connection string

## Run
1. Start MongoDB locally (or prepare an Atlas URI).
2. Create the environment file:
   ```powershell
   cd 05-contact-manager-jwt
   Copy-Item .env.example .env        # macOS/Linux: cp .env.example .env
   ```
3. Edit `.env`: set `MONGO_URI` and replace `JWT_SECRET` with a long random value. Never share or commit `.env`.
4. Install and start:
   ```powershell
   npm install
   npm start
   ```
   The API listens on port 5000 after MongoDB connects.
5. In Postman register, log in, copy the returned `token`, and for every contact request choose **Authorization > Bearer Token** and paste it.

| Method | Endpoint | JSON body / action |
|---|---|---|
| POST | `/api/auth/register` | `{"name":"A","email":"a@example.com","password":"pass123"}` |
| POST | `/api/auth/login` | `{"email":"a@example.com","password":"pass123"}` - copy token |
| GET | `/api/contacts` | List logged-in user's contacts (Bearer token) |
| POST | `/api/contacts` | `{"name":"Sam","email":"sam@mail.com","phone":"9876543210"}` |
| GET / PUT / DELETE | `/api/contacts/:id` | Use the contact ID returned by POST (Bearer token) |

Passwords are hashed with bcryptjs and all contact routes are protected by JWT middleware; each contact belongs to the authenticated user.
