# 🚀 Job Portal - Full Stack CRUD Application

A full-stack job portal application built with modern web technologies, enabling complete CRUD operations for job listings.

- **Frontend:** Next.js (React)
- **Backend:** Node.js + Express.js
- **Database:** MongoDB + Mongoose ODM

## ✨ Core Features

### For Users
- ✅ Create new job listings  
- 📋 View all available jobs  
- 🔍 View detailed information of a specific job  
- 🔄 Update job status (Open / Closed)  
- 🗑️ Delete a job listing  

### Frontend (Next.js)
- Responsive job listing page  
- Detailed job view  
- Form to create new jobs  
- Status update toggle  
- Delete job with confirmation  
- Seamless API integration  

### Backend (Express + MongoDB)
- RESTful API endpoints  
- MongoDB database integration using Mongoose  
- Full CRUD support  
- Data validation with Mongoose schemas  

---

## 📁 Project Structure
Assignment---Job-Portal/
├── job-frontend/ # Next.js frontend application
├── backend/ # Express backend application
└── README.md # Project documentation


---

## 🗄️ Database Setup

Use **local MongoDB** instance with the following connection string:

mongodb://localhost:27017/jobportal


> Make sure MongoDB is running locally before starting the backend.

---

## ⚙️ Backend Setup (Express + MongoDB)

1. **Navigate to the backend folder**  
   ```bash
   cd backend


> Make sure MongoDB is running locally before starting the backend.

---

## ⚙️ Backend Setup (Express + MongoDB)

1. **Navigate to the backend folder**  
   ```bash
   cd backend

2. **Install dependencies

npm install

3. **Create a .env file inside the backend folder with these variables:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Example for local DB:
MONGO_URI=mongodb://localhost:27017/jobportal

4. **Start the backend server
node server.js

The backend will run at: http://localhost:5000


💻 Frontend Setup (Next.js)

1. **Navigate to the frontend folder
cd job-frontend

2. **Install dependencies
npm install

3. **Create a .env.local file inside the job-frontend folder:
NEXT_PUBLIC_API_URL=http://localhost:5000/api/jobs

4. **Run the frontend development server
npm run dev

The frontend will be available at: http://localhost:3000

🔗 API Endpoints (Backend)
All endpoints are relative to http://localhost:5000/api/jobs

Method	Endpoint	Description
GET	/api/jobs	Get all jobs
GET	/api/jobs/:id	Get a single job by ID
POST	/api/jobs	Create a new job
PATCH	/api/jobs/:id	Update job status
DELETE	/api/jobs/:id	Delete a job

🚀 How to Run the Full Project
Follow these steps in order:

Step 1 – Start Backend
cd backend
node server.js

Step 2 – Start Frontend (in a new terminal)
cd job-frontend
npm install   # only needed once
npm run dev

Step 3 – Open in Browser
Navigate to http://localhost:3000

⚠️ Important Notes
Start the backend before the frontend – otherwise API calls will fail.
MongoDB must be running – ensure your local MongoDB service is active.
Do NOT upload node_modules – it is ignored via .gitignore.
Do NOT upload .env or .env.local files – they contain sensitive credentials.
Double-check the API URL in job-frontend/.env.local – it must match your backend address.

👨‍💻 Author
Kaushalya Perera
GitHub: https://github.com/kaushalya999
