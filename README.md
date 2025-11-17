# Task Management System - Full Stack Application

A modern **Full-Stack Task Management System** built with **Next.js**, **Express.js**, **Prisma**, and **PostgreSQL**. This project supports user authentication, task CRUD operations, and is fully deployed on the cloud (Frontend on **Vercel**, Backend on **Render**).  

---

## Features

- **User Authentication**: Register, login, and manage sessions securely using JWT tokens.  
- **Task Management**: Create, read, update, and delete tasks. Track task status (`pending`, `done`).  
- **Responsive Frontend**: Built with **Next.js** and modern UI design.  
- **REST API Backend**: Powered by **Express.js** with **Prisma ORM** connecting to **PostgreSQL**.  
- **Cloud Deployment**: Frontend on Vercel, Backend on Render, PostgreSQL hosted on Render.  
- **Secure & Scalable**: Environment variables for secrets, CORS enabled, proper error handling.  

---

## Tech Stack

| Frontend         | Backend         | Database        | ORM       |
|-----------------|----------------|----------------|-----------|
| Next.js          | Express.js      | PostgreSQL     | Prisma    |
| Axios            | JWT & Cookies   | Hosted on Render | Prisma Client |

---

## Getting Started

### Clone the Repository

```bash
git clone <your-repo-url>
cd <your-project-folder>

Frontend
cd frontend
npm install
npm run dev


Open http://localhost:3000
 in your browser to see the frontend.

 Backend
cd backend
npm install
npm run build
npm run start


Backend runs on port 4000 by default. Make sure .env is configured correctly for your database connection.

Deployment

Frontend: Vercel

Backend: Render

Database: PostgreSQL hosted on Render

Ensure DATABASE_URL in .env points to the deployed PostgreSQL database for production.

API Endpoints
Users
Method	Endpoint	Description
POST	/api/users/register	Register a new user
POST	/api/users/login	Login user
GET	/api/users/me	Get current user info
Tasks
Method	Endpoint	Description
GET	/api/tasks	Get all tasks for user
POST	/api/tasks	Create a new task
PUT	/api/tasks/:id	Update a task
DELETE	/api/tasks/:id	Delete a task
Learn More

Next.js Documentation

Prisma Documentation

Render Documentation

Author

Shivani Yadav
Full-Stack Developer | MERN & Next.js Enthusiast

✨ This project is fully tested and ready for production use!