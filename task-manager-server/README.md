# 🎨 Task Manager – Backend


# Backend REST API for the Task Management Application using **Node.js**, **Express**, and **MongoDB**.

---

## 🚀 Features

- User signup & login
- JWT-based authentication
- Password hashing with bcrypt
- CRUD operations for tasks
- User-specific tasks (multi-user support)
- Auth middleware for protected routes
- Centralized error handling

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- cors

---

## 📂 Folder Structure

server/
├── controllers/ # Auth & Task controllers
├── models/ # User & Task schemas
├── routes/ # Auth & Task routes
├── middleware/ # Auth & Error middleware
├── config/ # DB connection
├── utils/ # Token generator
├── App.js
└── server.js

## ⚙️ Setup Instructions

### 1. Install dependencies
cd task-manager-server
npm install

### 2. Environment Variables
create .env file

PORT=5000
MONGO_URI=your_mongodb_connection_string or mongodb://127.0.0.1:27017
JWT_SECRET=your_jwt_secret

### 3. start server
npm run dev

### 4. backend will run on
http://localhost:5000


### 🔐 API Endpoints
## Auth Routes
Method	Endpoint	Description
POST	/api/v1/auth/signup	Register user
POST	/api/v1/auth/login	Login user

## Task Routes (Protected) All task routes require Authorization: Bearer <token>
Method	Endpoint	Description
GET	/api/v1/tasks	Get all tasks
POST	/api/v1/tasks	Create task
PUT	/api/v1/tasks/:id	Update task
DELETE	/api/v1/tasks/:id	Delete task
