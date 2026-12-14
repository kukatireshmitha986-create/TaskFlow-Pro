# 🚀 TaskFlow Pro – Task Management REST API

<p align="center">
  <strong>A secure, scalable REST API for managing personal tasks with JWT Authentication.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-24-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-API-black?logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" />
  <img src="https://img.shields.io/badge/JWT-Authentication-blue?logo=jsonwebtokens" />
  <img src="https://img.shields.io/badge/Swagger-API%20Docs-brightgreen?logo=swagger" />
  <img src="https://img.shields.io/badge/Deployment-Render-purple?logo=render" />
</p>

## 🌐 Live Demo

- **Live API:** https://taskflow-pro-60ta.onrender.com
- **Swagger API Documentation:** https://taskflow-pro-60ta.onrender.com/api-docs
- **GitHub Repository:** https://github.com/kukatireshmitha986-create/TaskFlow-Pro

---

## 📌 Project Overview

TaskFlow Pro is a secure Task Management REST API built using Node.js, Express.js, and MongoDB.

It allows registered users to create, retrieve, update, delete, search, filter, sort, and track their tasks through RESTful API endpoints.

The application implements JWT-based authentication and user-specific task ownership to ensure that users can access and manage only their own tasks.

## ✨ Key Features

### 🔐 Authentication & Security
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected task management routes.
- User-specific task ownership.
- Input validation and error handling.
- Helmet security headers.
- API rate limiting.
- Environment variable configuration.

### 📋 Task Management
- Create, read, update, and delete tasks.
- Task status management:
  - Pending
  - In Progress
  - Completed
- Priority levels:
  - Low
  - Medium
  - High
- Task categories:
  - Personal
  - Work
  - Study
  - Project
  - Other
- Optional due dates.
- Automatic timestamps.

### 🔎 Advanced Functionality
- Search tasks by title.
- Filter tasks by status, priority, and category.
- Sort tasks by date and due date.
- Pagination.
- Task statistics.
- Overdue task tracking.

### 📚 API Documentation & Testing
- Interactive Swagger documentation.
- Postman API collection.
- REST API response validation.
- Authentication and authorization testing.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Swagger | API documentation |
| Postman | API testing |
| Render | Deployment |
| dotenv | Environment configuration |
| Helmet | Security headers |

## 🏗️ Project Architecture

```text
TaskManagementSystem/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── taskController.js
│
├── docs/
│   └── swagger.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── taskModel.js
│   └── userModel.js
│
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── utils/
│   └── asyncHandler.js
│
├── postman/
│   └── TaskFlow Pro API.postman_collection.json
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## 🔑 Authentication API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and generate JWT |

Task endpoints require a valid Bearer JWT token.

## 📌 Task API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API health check |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve user's tasks |
| GET | `/api/tasks/:id` | Retrieve a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Task statistics |
| GET | `/api/tasks/overdue` | Retrieve overdue tasks |

## 🔍 Query Parameters

| Parameter | Description |
|---|---|
| status | Filter by task status |
| priority | Filter by priority |
| category | Filter by category |
| search | Search by task title |
| sort | Sort task records |
| page | Pagination page number |
| limit | Number of records per page |

Example:

```http
GET /api/tasks?status=Pending&priority=High
```

## 🔐 How Authentication Works

1. A user registers using their name, email, and password.
2. Passwords are securely hashed using bcrypt.
3. The user logs in with their credentials.
4. The API generates a JWT token.
5. The client sends the token using the Bearer authentication scheme.
6. Authentication middleware verifies the token.
7. Users can access only their own tasks.

## 🚀 Installation & Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/kukatireshmitha986-create/TaskFlow-Pro.git
```

### 2. Navigate to the project folder

```bash
cd TaskFlow-Pro
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
```

Never upload your actual `.env` file or credentials to GitHub.

### 5. Start the development server

```bash
npm run dev
```

### 6. Open the API

- API: http://localhost:5000
- Swagger: http://localhost:5000/api-docs

## 🧪 API Testing

The project includes a Postman collection containing requests for:

- User registration and login.
- Task creation and retrieval.
- Task updates and deletion.
- Filtering, sorting, and searching.
- Pagination and statistics.
- Input validation and error responses.
- JWT authentication.

Swagger provides an interactive interface for exploring and testing API endpoints.

## ☁️ Deployment

The application is deployed using Render with MongoDB Atlas as the cloud database.

**Deployment platform:** Render

**Database:** MongoDB Atlas

Required environment variables are configured through the Render dashboard.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building RESTful APIs using Node.js and Express.js.
- Designing MongoDB schemas with Mongoose.
- Implementing JWT authentication and authorization.
- Password hashing and secure credential handling.
- CRUD operations and advanced query handling.
- Middleware, validation, and error handling.
- API documentation using Swagger.
- API testing using Postman.
- Backend deployment using Render.
- Managing environment variables and application security.

## 🔮 Future Enhancements

- Task reminders and notifications.
- Dashboard analytics.
- Role-based access control.
- Frontend integration.
- Automated API testing.

## 👩‍💻 Developed By

**K. Reshmitha**

B.Tech – Artificial Intelligence & Data Science

- GitHub: https://github.com/kukatireshmitha986-create
- LinkedIn: https://linkedin.com/in/kukati-reshmitha-724686335

---

<p align="center">
  <strong>TaskFlow Pro – Organize Tasks. Track Progress. Stay Productive. 🚀</strong>
</p>
