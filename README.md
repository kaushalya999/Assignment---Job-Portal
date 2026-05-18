# 🚀 Job Portal - Full Stack CRUD Application

A full-stack Job Portal application built using:

- 🖥 Frontend: Next.js (React)
- ⚙️ Backend: Node.js + Express.js
- 🗄 Database: MongoDB (Mongoose)

This project allows users to perform full CRUD operations on job listings:
- Create jobs
- View all jobs
- View job details
- Update job status (Open / Closed)
- Delete jobs

---

# 📁 Project Structure

Assignment---Job-Portal/
│
├── job-frontend/ # Next.js Frontend
├── backend/ # Express Backend
└── README.md


---

# ✨ Features

## 🖥 Frontend (Next.js)
- Job listing page
- Job details page
- Create new job form
- Update job status (Open / Closed)
- Delete job
- API integration with backend

## ⚙️ Backend (Express + MongoDB)
- REST API
- MongoDB integration
- CRUD operations
- Mongoose schema validation

---

# 🗄 Database Setup

Local MongoDB

mongodb://localhost:27017/jobportal

---

Backend Setup

1. Install dependencies
```bash
cd backend
npm install

2.Create .env file inside /backend

PORT=5000
MONGO_URI=your_mongodb_connection_string

3. Run backend server
node server.js

Backend runs at:
http://localhost:5000

Frontend Setup

1. Install dependencies
cd job-frontend
npm install

2. Create .env.local file inside /job-frontend
NEXT_PUBLIC_API_URL=http://localhost:5000/api/jobs

3. Run frontend
npm run dev

Frontend runs at:
http://localhost:3000

API Endpoints

| Method | Endpoint      | Description       |
| ------ | ------------- | ----------------- |
| GET    | /api/jobs     | Get all jobs      |
| GET    | /api/jobs/:id | Get single job    |
| POST   | /api/jobs     | Create job        |
| PATCH  | /api/jobs/:id | Update job status |
| DELETE | /api/jobs/:id | Delete job        |

How to Run Full Project

Step 1 — Start Backend
cd backend
node server.js

Step 2 — Start Frontend
cd job-frontend
npm install
npm run dev

Step 3 — Open in Browser
http://localhost:3000

Important Notes
Backend must run before frontend
MongoDB must be running/connected
Do NOT upload node_module
Ensure API URL in frontend .env.local is correct

Kaushalya Perera
GitHub: https://github.com/kaushalya999
