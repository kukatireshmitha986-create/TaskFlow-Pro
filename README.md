# ⚡ TaskFlow Pro
### Secure Task Management REST API | Backend Engineering Project

<p align="center">
  <b>Plan smarter. Organize better. Get things done.</b>
  <br/>
  A secure, scalable REST API built with Node.js, Express.js and MongoDB.
</p>

<p align="center">
  <a href="https://taskflow-pro-60ta.onrender.com"><img src="https://img.shields.io/badge/LIVE_API-Visit_Project-16A34A?style=for-the-badge&logo=render&logoColor=white" alt="Live API"/></a>
  <a href="https://taskflow-pro-60ta.onrender.com/api-docs"><img src="https://img.shields.io/badge/SWAGGER-API_Docs-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger Docs"/></a>
  <a href="https://github.com/kukatireshmitha986-create/TaskFlow-Pro"><img src="https://img.shields.io/badge/GITHUB-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=node.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express.js-Framework-000000?style=flat-square&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white"/>
  <img src="https://img.shields.io/badge/JWT-Authentication-000000?style=flat-square&logo=jsonwebtokens&logoColor=white"/>
  <img src="https://img.shields.io/badge/Swagger-Documentation-85EA2D?style=flat-square&logo=swagger&logoColor=black"/>
  <img src="https://img.shields.io/badge/Render-Deployed-46E3B7?style=flat-square&logo=render&logoColor=black"/>
</p>

---

## 🚀 Overview

**TaskFlow Pro** is a secure, feature-rich Task Management REST API designed to simplify task organization and management through a structured backend system.

Developed using **Node.js, Express.js, and MongoDB**, the application enables authenticated users to create, manage, track, search, and organize their personal tasks through RESTful endpoints.

Beyond basic CRUD functionality, the project implements JWT-based authentication, user-specific authorization, advanced filtering, sorting, pagination, task statistics, overdue task retrieval, centralized error handling, and interactive Swagger documentation.

The API is deployed on Render and uses MongoDB Atlas for cloud database connectivity.

## 🌟 Why TaskFlow Pro?

This project demonstrates practical backend development concepts through a real-world API implementation.

| Capability | Implementation |
|---|---|
| Authentication | JWT-based user authentication |
| Password Security | bcrypt password hashing |
| Authorization | User-specific task ownership |
| Database | MongoDB with Mongoose |
| API Design | RESTful architecture |
| Task Operations | Complete CRUD functionality |
| Data Discovery | Search and filtering |
| Data Management | Sorting and pagination |
| Task Insights | Statistics and overdue retrieval |
| Documentation | Swagger UI |
| Testing | Postman |
| Deployment | Render + MongoDB Atlas |

## ✨ Core Features

### 🔐 Authentication & Authorization
- User registration and login.
- Secure password hashing with bcrypt.
- JWT token generation and verification.
- Protected task management routes.
- User-specific task access and ownership validation.

### 📋 Task Management
- Create new tasks.
- Retrieve all personal tasks.
- Retrieve individual tasks by ID.
- Update existing tasks.
- Delete tasks.
- Organize tasks by status, priority, and category.

### 🔎 Search, Filtering & Data Handling
- Filter tasks by status.
- Filter tasks by priority.
- Filter tasks by category.
- Search tasks by title.
- Sort task results.
- Paginate API responses.

### 📊 Task Insights
- Retrieve task statistics.
- Identify overdue tasks.
- Organize and monitor task progress.

### 🛡️ API Reliability
- Request validation.
- Centralized error-handling middleware.
- Consistent API response structure.
- Authentication error handling.
- Invalid route and resource handling.

### 📘 Developer Experience
- Interactive Swagger API documentation.
- Postman API collection.
- Environment-based configuration.
- Cloud-hosted backend API.

## 🧰 Technology Stack

| Layer | Technologies |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token |
| Password Security | bcrypt |
| API Documentation | Swagger UI |
| API Testing | Postman |
| Deployment | Render |
| Version Control | Git & GitHub |

## 🏛️ Application Architecture

```text
                  CLIENT / POSTMAN / SWAGGER
                            |
                            v
                       EXPRESS API
                            |
               +------------+------------+
               |                         |
               v                         v
        AUTHENTICATION              TASK ROUTES
               |                         |
               v                         v
         AUTH CONTROLLER           TASK CONTROLLER
               |                         |
               v                         v
         USER MODEL                 TASK MODEL
               |                         |
               +------------+------------+
                            |
                            v
                       MONGODB ATLAS
```

### Project Structure

```text
TaskFlow-Pro/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── taskController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── User.js
│   └── Task.js
│
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── postman/
│   └── TaskFlow Pro API.postman_collection.json
│
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## 🔗 API Reference

### Authentication Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Task Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve personal tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Retrieve task statistics |
| GET | `/api/tasks/overdue` | Retrieve overdue tasks |

### Query Parameters

The task listing endpoint supports:

| Parameter | Purpose |
|---|---|
| `status` | Filter by task status |
| `priority` | Filter by priority |
| `category` | Filter by category |
| `search` | Search by task title |
| `sort` | Sort task results |
| `page` | Select result page |
| `limit` | Control results per page |

Example request:

```http
GET /api/tasks?status=Pending&priority=High
```

## 🔒 Security Implementation

Security is an important part of TaskFlow Pro.

- Passwords are stored as bcrypt hashes rather than plain text.
- JWT middleware verifies authentication tokens.
- Protected endpoints require valid authentication.
- Task operations are scoped to the authenticated user.
- Users cannot access another user's tasks through task ID manipulation.
- Environment variables are used for sensitive configuration.

**Authentication example:**

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📖 Interactive API Documentation

Explore the API through Swagger UI.

<p align="center">
  <a href="https://taskflow-pro-60ta.onrender.com/api-docs">
    <img src="https://img.shields.io/badge/EXPLORE_API-Open_Swagger_Documentation-85EA2D?style=for-the-badge&logo=swagger&logoColor=black"/>
  </a>
</p>

Swagger provides an interactive interface to explore endpoints, inspect request formats, authorize protected requests, and test API operations.

## 🧪 API Testing

The project includes a Postman collection located in:

`postman/TaskFlow Pro API.postman_collection.json`

Testing scenarios include:

- User registration and login.
- Task creation and retrieval.
- Task updates and deletion.
- Search and filtering.
- Sorting and pagination.
- Task statistics and overdue tasks.
- Authentication and validation errors.

## ⚙️ Run Locally

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or MongoDB instance
- Git

### Step 1 — Clone the repository

```bash
git clone https://github.com/kukatireshmitha986-create/TaskFlow-Pro.git
```

### Step 2 — Navigate into the project

```bash
cd TaskFlow-Pro
```

### Step 3 — Install dependencies

```bash
npm install
```

### Step 4 — Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d
```

> Never commit `.env` or expose database credentials and JWT secrets.

### Step 5 — Start the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:5000
```

## ☁️ Live Deployment

| Component | Platform |
|---|---|
| Backend API | Render |
| Database | MongoDB Atlas |
| API Documentation | Swagger UI |

**Live API:** https://taskflow-pro-60ta.onrender.com

**Swagger Documentation:** https://taskflow-pro-60ta.onrender.com/api-docs

## 🧠 Technical Skills Demonstrated

This project provided hands-on experience in:

- Backend development with Node.js and Express.js.
- REST API architecture and endpoint design.
- Database modeling and MongoDB integration.
- Authentication and authorization with JWT.
- Password security using bcrypt.
- Express middleware and error handling.
- API validation and response management.
- Search, filtering, sorting, and pagination.
- API testing and documentation.
- Cloud deployment and environment configuration.
- Git and GitHub version control.

## 🔮 Future Improvements

- Interactive frontend dashboard.
- Task reminders and notification integration.
- Advanced task analytics and visualizations.
- Automated API test coverage.
- Role-based access control.

## 👩‍💻 About the Developer

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

Interested in backend development, data analytics, Python, SQL, and building practical technology solutions.

<p>
  <a href="https://github.com/kukatireshmitha986-create"><img src="https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github&logoColor=white"/></a>
  <a href="https://linkedin.com/in/kukati-reshmitha-724686335"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/></a>
</p>

---

<p align="center">
  <b>⚡ TaskFlow Pro — Organize Work. Manage Tasks. Stay Productive.</b>
  <br/>
  <sub>Built with Node.js, Express.js and MongoDB.</sub>
</p>
