# Finance Dashboard Backend

Production-ready backend for a Finance Dashboard System built with Node.js, Express, and MongoDB.

## Tech Stack
- Node.js & Express
- MongoDB & Mongoose
- Security: JWT, bcryptjs, Helmet, CORS, Rate Limit
- Validation: Joi

## Setup Instructions

1. Install dependencies
```bash
npm install
```

2. Make sure MongoDB is running locally on port 27017 or update `.env` with your cluster URL.

3. Setup environment variables:
Create a `.env` file from the default `.env` provided or use what is configured there.

4. Seed the Database
```bash
node seed.js
```

5. Start the Server
```bash
npm run dev
```

## API Testing

**Users seeded defaults:**
- email: `admin@test.com`, `analyst@test.com`, `viewer@test.com`
- password: `password123`

You can use Postman to test the endpoints.
- Base URL: `http://localhost:5000/api`
- Login: `POST /auth/login` to get the JWT token.
- Dashboard info: `GET /dashboard/summary`
- Records info: `GET /records`

Remember to set the Bearer token in the Headers `Authorization: Bearer <token>` for protected endpoints.
