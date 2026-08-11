# 🔐 User Authentication & Authorization System

A secure RESTful Authentication and Authorization API built using **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

The system provides user registration, secure password hashing using **bcrypt.js**, JWT-based authentication, protected routes, and role-based authorization for users and administrators.

---

## 📌 Features

- User registration
- Secure password hashing using bcrypt.js
- User login
- JWT-based authentication
- Protected routes
- Role-based authorization
- User and Admin roles
- MongoDB Atlas database integration
- Mongoose data modeling
- Input validation
- Environment variable configuration
- Postman API collection for testing
- Organized MVC-style folder structure

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- JavaScript (ES6)
- MongoDB Atlas
- Mongoose
- bcrypt.js
- JSON Web Token (JWT)
- Dotenv
- Postman
- Nodemon

---

## 📂 Project Structure

```text
AUTH-SYSTEM/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── authController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   └── User.js
│
├── routes/
│   ├── authRoutes.js
│   └── userRoutes.js
│
├── postman/
│   └── AUTH-SYSTEM.postman_collection.json
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

## 🔑 Authentication Flow

### Registration

```text
User
 ↓
POST /api/auth/register
 ↓
Validate Input
 ↓
Check Existing User
 ↓
Hash Password using bcrypt.js
 ↓
Save User in MongoDB
```

### Login

```text
User
 ↓
POST /api/auth/login
 ↓
Find User
 ↓
Compare Password using bcrypt.js
 ↓
Generate JWT
 ↓
Return Authentication Token
```

### Protected Route

```text
Client
 ↓
JWT Token
 ↓
Authentication Middleware
 ↓
Verify Token
 ↓
Protected Route
```

### Authorization

```text
JWT
 ↓
User Role
 ↓
Authorization Middleware
 ↓
Allowed / Denied
```

---

## 👤 User Model

Each user contains the following fields:

| Field | Type | Required | Description |
|------|------|----------|-------------|
| `name` | String | Yes | User's name |
| `email` | String | Yes | Unique user email |
| `password` | String | Yes | Hashed password |
| `role` | String | No | `user` or `admin` |

Mongoose also generates:

- `_id`
- `createdAt`
- `updatedAt`

---

# 📡 API Endpoints

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/users/profile` | Access protected profile | JWT Required |
| GET | `/api/users/admin` | Access admin-only route | JWT + Admin Role |

---

# 1️⃣ Register User

### Endpoint

```text
POST /api/auth/register
```

### Request Body

```json
{
    "name": "Test User",
    "email": "testuser@example.com",
    "password": "Password123",
    "role": "user"
}
```

### Successful Response

```json
{
    "success": true,
    "message": "User registered successfully",
    "data": {
        "id": "user_id",
        "name": "Test User",
        "email": "testuser@example.com",
        "role": "user"
    }
}
```

The password is hashed using bcrypt.js before being stored in MongoDB.

---

# 2️⃣ Login User

### Endpoint

```text
POST /api/auth/login
```

### Request Body

```json
{
    "email": "testuser@example.com",
    "password": "Password123"
}
```

### Successful Response

```json
{
    "success": true,
    "message": "Login successful",
    "token": "JWT_TOKEN",
    "data": {
        "id": "user_id",
        "name": "Test User",
        "email": "testuser@example.com",
        "role": "user"
    }
}
```

The returned JWT token is used to access protected routes.

---

# 3️⃣ Protected Profile

### Endpoint

```text
GET /api/users/profile
```

### Authorization

Use a Bearer Token:

```text
Authorization: Bearer <JWT_TOKEN>
```

### Successful Response

```json
{
    "success": true,
    "message": "Protected profile accessed successfully",
    "user": {
        "id": "user_id",
        "role": "user",
        "iat": 1234567890,
        "exp": 1234571490
    }
}
```

Without a valid JWT token, the API returns:

```json
{
    "success": false,
    "message": "Access denied. No token provided."
}
```

---

# 4️⃣ Admin Route

### Endpoint

```text
GET /api/users/admin
```

### Authorization

A valid JWT token with the `admin` role is required.

```text
Authorization: Bearer <JWT_TOKEN>
```

### Admin Response

```json
{
    "success": true,
    "message": "Admin route accessed successfully",
    "user": {
        "id": "user_id",
        "role": "admin"
    }
}
```

A normal user receives:

```json
{
    "success": false,
    "message": "Access denied. Insufficient permissions."
}
```

---

# 🔐 Password Security

Passwords are never stored as plain text.

During registration:

```text
Password
   ↓
bcrypt.hash()
   ↓
Hashed Password
   ↓
MongoDB
```

Example stored password:

```text
$2b$10$................................
```

During login:

```text
Entered Password
       ↓
bcrypt.compare()
       ↓
Stored Hash
       ↓
Valid / Invalid
```

---

# 🎟️ JWT Authentication

After successful login, the server generates a JSON Web Token containing user information such as:

```json
{
    "id": "user_id",
    "role": "user"
}
```

The token is signed using the `JWT_SECRET` environment variable.

Protected routes verify this token before allowing access.

---

# 🗄️ Database

The project uses **MongoDB Atlas** for persistent user storage.

Database structure:

```text
TASK-MANAGER Cluster
│
└── AUTH-SYSTEM
    │
    └── users
```

Example user document:

```json
{
    "_id": "ObjectId",
    "name": "Awadh Patel",
    "email": "awadh@example.com",
    "password": "$2b$10$hashedPassword",
    "role": "user",
    "createdAt": "2026-08-11T10:44:14.444Z",
    "updatedAt": "2026-08-11T10:44:14.444Z"
}
```

---

# ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
JWT_SECRET=your_super_secret_key
```

### Example

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/AUTH-SYSTEM
PORT=3000
JWT_SECRET=your_super_secret_key_12345
```

> Never commit the `.env` file to GitHub because it contains sensitive credentials.

---

# ▶️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/AwadhLal/AUTH-SYSTEM.git
```

### 2. Navigate to the project

```bash
cd AUTH-SYSTEM
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file and add:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
JWT_SECRET=your_secret_key
```

### 5. Start the development server

```bash
npm run dev
```

Server will run at:

```text
http://localhost:3000
```

---

# 🧪 Postman Testing

A Postman collection is included in the project:

```text
postman/AUTH-SYSTEM.postman_collection.json
```

The collection contains:

```text
Register
Login
Protected Profile
Admin Route
```

### Testing Flow

```text
1. Register
      ↓
2. Login
      ↓
3. Copy JWT Token
      ↓
4. Use Bearer Token
      ↓
5. Test Protected Profile
      ↓
6. Test Admin Route
```

---

# 🛡️ Security

The project follows basic security practices:

- Passwords are hashed using bcrypt.js
- JWT is used for authentication
- Protected routes require authentication
- Admin routes require appropriate authorization
- MongoDB credentials are stored in environment variables
- `.env` is excluded from Git
- `node_modules` is excluded from Git

---

## 📄 .gitignore

```text
node_modules/
.env
```

---

# 🚀 API Base URL

```text
http://localhost:3000
```

### Authentication

```text
/api/auth/register
/api/auth/login
```

### User Routes

```text
/api/users/profile
/api/users/admin
```

---

## 👨‍💻 Author

**Awadh Lal**

GitHub:  
https://github.com/AwadhLal