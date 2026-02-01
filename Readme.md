## for backend/server line number 5 to 80

## for fronted/client line number 84 to 78 last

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



# 🎨 Task Manager – Frontend  

# Frontend of the Task Management Application built with **React (Vite)** and **Tailwind CSS**.

---

## 🚀 Features

- User authentication (Login / Signup)
- JWT-based session handling
- Display logged-in user name in Navbar
- Create, update, delete tasks
- Edit task using the same form
- Deadline remaining time display
- Protected routes (Dashboard)
- Responsive UI with Tailwind CSS

---

## 🛠 Tech Stack

- React (Vite)
- React Router DOM
- Tailwind CSS
- Context API
- Fetch API

---

## 📂 Folder Structure

src/
├── components/ # Navbar, TaskCard, Loader
├── pages/ # Login, Signup, Dashboard
├── services/ # API calls (auth, tasks)
├── context/ # AuthContext
├── hooks/ # useAuth
├── utils/ # token helpers
├── index.css
├── App.jsx
└── main.jsx

## ⚙️ Setup Instructions

### 1. Install dependencies
cd task-manager-client > npm install

### 2. Create .env file add this --> 
VITE_API_BASE_URL=http://localhost:5000/api/v1

### 3.Start Development Server
npm run dev

### 4. Fronted will run on
http://localhost:5173


### 🔗 API Integration

### The frontend communicates with the backend via REST APIs.

## Auth APIs

POST /auth/signup
POST /auth/login

## Task APIs (Protected)

GET /tasks  
POST /tasks
PUT /tasks/:id
DELETE /tasks/:id