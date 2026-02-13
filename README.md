# 🚀 Project Management Application (MERN Stack)

A full-stack Project Management Application built using the MERN stack (MongoDB, Express.js, React.js, Node.js).

This application allows users to create projects, manage tasks, track progress, and organize workflow efficiently using a clean dashboard and drag-and-drop task management.

---

## ✨ Features

- 🔐 JWT Authentication (Register/Login)
- 🛡 Protected Routes
- 👥 Role-Based Access Control (Admin/User)
- 📁 Project CRUD Operations
- 📝 Task CRUD Operations inside Projects
- 📊 Dashboard with Real-Time Task Statistics
- 🎯 Drag & Drop Task Status Update
- 📱 Fully Responsive UI

---

## 🛠 Tech Stack

### Frontend
- React.js (Functional Components & Hooks)
- React Router DOM
- React DnD (Drag and Drop)
- React Hot Toast
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt.js
- Express Validator

---

## 📂 Project Structure

```
project-management-app/
│
├── frontend/          # React Frontend
│   ├── src/
│   └── package.json
│
├── backend/          # Express Backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔹 Prerequisites

- Node.js (v16+ recommended)
- MongoDB
- npm or yarn

---

## 🖥 Backend Setup

```bash
git clone <repository-url>
cd project-management-app/server
npm install
```

Create a `.env` file inside `server` folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Run backend:

```bash
npm run dev
```

---

## 🌐 Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file inside `frontend` folder:

```
REACT_APP_API_URL=http://localhost:5000
```

Run frontend:

```bash
npm start
```

Frontend will run on:
```
http://localhost:3000
```

---

## 📊 API Endpoints

### 🔐 Authentication
- POST `/api/auth/register`
- POST `/api/auth/login`

### 📁 Projects
- GET `/api/projects`
- POST `/api/projects`
- GET `/api/projects/:id`
- PUT `/api/projects/:id`
- DELETE `/api/projects/:id`

### 📝 Tasks
- POST `/api/tasks`
- PUT `/api/tasks/:id`
- DELETE `/api/tasks/:id`
- GET `/api/tasks/stats`

---

## 📈 Dashboard Overview

The dashboard displays:

- Total Projects
- Total Tasks
- Completed Tasks
- Pending Tasks
- Completion Percentage

---

## 🔒 Authentication & Authorization

- JWT-based authentication
- Middleware-protected routes
- Role-based access control
- Password hashing using bcrypt

---

## 🚀 Future Improvements

- Real-time updates using Socket.io
- Activity logs
- File attachments in tasks
- Project deadlines & reminders
- Team collaboration features
- Deployment with Docker

---

## 👨‍💻 Author

Your Name  
Full Stack Developer  

---

## 📄 License

This project is licensed under the MIT License.
