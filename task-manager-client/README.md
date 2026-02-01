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