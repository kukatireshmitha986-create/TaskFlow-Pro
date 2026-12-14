# ⚡ TaskFlow Pro – Task Management REST API

### Plan Smarter. Organize Better. Get Things Done.

<p align="center">
  <strong>A secure and feature-rich backend API for managing personal tasks.</strong>
</p>

<p align="center">
  <a href="https://taskflow-pro-60ta.onrender.com/">
    <img src="https://img.shields.io/badge/Live_API-Visit-brightgreen?style=for-the-badge&logo=render" alt="Live API"/>
  </a>
  <a href="https://taskflow-pro-60ta.onrender.com/api-docs">
    <img src="https://img.shields.io/badge/Swagger-API_Documentation-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger Documentation"/>
  </a>
  <a href="https://github.com/kukatireshmitha986-create/TaskFlow-Pro">
    <img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github" alt="GitHub Repository"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white" alt="Express.js"/>
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/JWT-Authentication-purple?style=flat&logo=jsonwebtokens&logoColor=white" alt="JWT"/>
  <img src="https://img.shields.io/badge/Postman-FF6C37?style=flat&logo=postman&logoColor=white" alt="Postman"/>
  <img src="https://img.shields.io/badge/Render-Cloud_Deployment-46E3B7?style=flat&logo=render&logoColor=black" alt="Render"/>
</p>

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Application Architecture](#-application-architecture)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Authentication and Security](#-authentication-and-security)
- [API Documentation](#-interactive-api-documentation)
- [Screenshots](#-project-screenshots)
- [Installation and Setup](#-installation-and-setup)
- [Environment Variables](#-environment-variables)
- [Live Deployment](#-live-deployment)
- [Skills Demonstrated](#-skills-demonstrated)
- [Future Enhancements](#-future-enhancements)
- [About the Developer](#-about-the-developer)

---

## 🚀 Project Overview

**TaskFlow Pro** is a Task Management REST API developed using **Node.js, Express.js and MongoDB**.

The application provides a structured backend solution that allows authenticated users to create, retrieve, update, delete, search and organize their personal tasks through RESTful API endpoints.

Beyond basic CRUD functionality, TaskFlow Pro implements JWT-based authentication, user-specific task authorization, advanced filtering, search, sorting, pagination, task statistics and overdue task retrieval.

The project also integrates Swagger for interactive API documentation, Postman for API testing, MongoDB Atlas for database hosting and Render for deployment.

### 🎯 Project Objectives

- Develop a modular REST API using Node.js and Express.js.
- Implement secure user authentication and authorization.
- Perform database operations using MongoDB and Mongoose.
- Build task search, filtering, sorting and pagination functionality.
- Document and test API endpoints.
- Deploy a backend application to a cloud platform.

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔐 User Authentication | User registration and login |
| 🛡️ JWT Authorization | Token-based access to protected routes |
| 🔑 Password Security | Password hashing using bcrypt |
| 📝 Task Management | Create, retrieve, update and delete tasks |
| 👤 Task Ownership | User-specific task access |
| 🔎 Search | Search tasks by title |
| 🎯 Filtering | Filter by status, priority and category |
| ↕️ Sorting | Organize task results |
| 📄 Pagination | Retrieve records in manageable pages |
| 📊 Task Statistics | Retrieve task summary information |
| ⏰ Overdue Tasks | Retrieve overdue tasks |
| ✅ Validation | Validate incoming API requests |
| ⚠️ Error Handling | Centralized error-handling middleware |
| 📘 API Documentation | Interactive Swagger UI |
| 🧪 API Testing | Postman collection |
| 🚀 Deployment | Render and MongoDB Atlas |

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Programming Language | JavaScript |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Hashing | bcrypt |
| Security Middleware | Helmet, CORS |
| Rate Limiting | express-rate-limit |
| API Documentation | Swagger UI |
| API Testing | Postman |
| Deployment | Render |
| Version Control | Git and GitHub |

## 🏗️ Application Architecture

```text
CLIENT / POSTMAN / SWAGGER
          |
          v
    EXPRESS SERVER
          |
   SECURITY MIDDLEWARE
          |
     AUTH / TASK ROUTES
          |
       CONTROLLERS
          |
        MODELS
          |
     MONGODB ATLAS

### Architecture Components

- **Routes:** Define authentication and task API endpoints.
- **Controllers:** Handle application logic and API operations.
- **Models:** Define database schemas using Mongoose.
- **Middleware:** Handle authentication, security and error responses.
- **Configuration:** Manages database connectivity.
- **Swagger:** Provides interactive API documentation.

## 📂 Project Structure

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
├── docs/
│   └── swagger.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── User.js
│   └── Task.js
│
├── postman/
│   └── TaskFlow Pro API.postman_collection.json
│
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── utils/
│
├── screenshots/
│   ├── swagger.png
│   └── postman.png
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 🔗 API Endpoints

**Base URL**

```text
https://taskflow-pro-60ta.onrender.com
```

### 1. Authentication APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### 2. Task Management APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve personal tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Retrieve task statistics |
| GET | `/api/tasks/overdue` | Retrieve overdue tasks |

### 3. Search and Filtering

The task listing endpoint supports query parameters for organizing and retrieving tasks.

| Parameter | Description |
|---|---|
| `status` | Filter tasks by status |
| `priority` | Filter tasks by priority |
| `category` | Filter tasks by category |
| `search` | Search tasks by title |
| `sort` | Sort task results |
| `page` | Select the result page |
| `limit` | Set the number of results |

**Example request:**

```http
GET /api/tasks?status=Pending&priority=High
```

**Authentication:** Protected task endpoints require a valid JWT Bearer token.

## 🔐 Authentication and Security

TaskFlow Pro uses JWT-based authentication to protect task management operations.

### Authentication Workflow

1. A user registers with account details.
2. The password is hashed using bcrypt.
3. The user logs in with valid credentials.
4. The API returns an authentication token.
5. The token is included in protected API requests.
6. The server verifies the token.
7. Users can access their authorized task records.

### Authorization Header

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Security Measures

- JWT-based authentication.
- Password hashing using bcrypt.
- Helmet security headers.
- CORS configuration.
- API rate limiting.
- Request payload size restrictions.
- Environment-based secret configuration.
- Centralized error handling.
- User-specific task authorization.

## 📘 Interactive API Documentation

TaskFlow Pro integrates Swagger UI to make API exploration and testing easier.

Developers can:

- Explore available API endpoints.
- Inspect request parameters and response formats.
- Authorize protected API requests.
- Test API operations through the browser.

<kbd>Live Swagger Documentation</kbd>

**[Open TaskFlow Pro – Swagger UI](https://taskflow-pro-60ta.onrender.com/api-docs)**

## 🧪 API Testing with Postman

The project includes a Postman collection for testing authentication and task management operations.

Testing scenarios include:

- User registration and login.
- Task creation and retrieval.
- Task updates and deletion.
- Search and filtering.
- Sorting and pagination.
- Task statistics and overdue tasks.
- Authentication and validation scenarios.

**Postman Collection:** `postman/TaskFlow Pro API.postman_collection.json`

## 📸 Project Screenshots

### 1. Swagger API Documentation

Interactive Swagger interface displaying the available API endpoints and operations.

![TaskFlow Pro Swagger API Documentation](screenshots/swagger.png)

### 2. Postman API Testing

Postman request and successful API response demonstrating endpoint testing.

![TaskFlow Pro Postman API Testing](screenshots/postman.png)

## 📸 API Testing Screenshots

The following screenshots demonstrate the API functionality, CRUD operations, filtering, searching, pagination, validation, and error handling of TaskFlow Pro using Postman.

### 1. CRUD Operations

**Create Task — POST**

[View Create Task Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/create-task.png)

**Get All Tasks — GET**

[View Get All Tasks Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/get-all-tasks.png)

**Get Task By ID — GET**

[View Get Task By ID Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/get-task-by-id.png)

**Update Task — PATCH**

[View Update Task Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/update-task.png)

**Delete Task — DELETE**

[View Delete Task Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/delete-task.png)

---

### 2. Filtering, Search and Pagination

**Filter Tasks by Status**

[View Filter by Status Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/filter-by-status.png)

**Filter Tasks by Priority**

[View Filter by Priority Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/filter-by-priority.png)

**Search Tasks by Title**

[View Search Tasks Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/search-tasks.png)

**Task Statistics**

[View Task Statistics Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/task-statistics.png)

**Pagination**

[View Pagination Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/pagination.png)

---

### 3. Validation and Error Handling

**Missing Title Validation Error**

[View Missing Title Error Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/missing-title-error.png)

**Invalid Task ID Error**

[View Invalid Task ID Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/invalid-task-id.png)

---

### 4. API Documentation

**Swagger API Documentation**

[View Swagger Documentation Screenshot](https://github.com/kukatireshmitha986-create/TaskFlow-Pro/blob/main/screenshots/swagger.png)

## ⚙️ Installation and Setup

Follow these steps to run TaskFlow Pro locally.

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account or a MongoDB instance

### Step 1: Clone the Repository

```bash
git clone https://github.com/kukatireshmitha986-create/TaskFlow-Pro.git
```

### Step 2: Navigate to the Project

```bash
cd TaskFlow-Pro
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Replace the placeholder values with your own configuration.

### Step 5: Start the Development Server

```bash
npm run dev
```

Alternatively, use the start script:

```bash
npm start
```

### Step 6: Access the API

Local API:

```text
http://localhost:5000
```

Local Swagger Documentation:

```text
http://localhost:5000/api-docs
```

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used for JWT signing |

**Security reminder:** Never commit your `.env` file, database credentials or JWT secrets to GitHub.

## ☁️ Live Deployment

TaskFlow Pro is deployed using cloud-based services.

| Component | Platform |
|---|---|
| Backend API | Render |
| Database | MongoDB Atlas |
| API Documentation | Swagger UI |
| Source Code | GitHub |

### Explore the Live Project

- 🚀 **Live API:** https://taskflow-pro-60ta.onrender.com/
- 📘 **Swagger Documentation:** https://taskflow-pro-60ta.onrender.com/api-docs
- 💻 **GitHub Repository:** https://github.com/kukatireshmitha986-create/TaskFlow-Pro

*Note: The first request after a period of inactivity may take some time because of Render's free-instance sleep behavior.*

## 💡 Skills Demonstrated

This project demonstrates practical experience in:

- Backend development using Node.js and Express.js.
- RESTful API design and implementation.
- CRUD operations and backend architecture.
- MongoDB database integration using Mongoose.
- JWT authentication and authorization.
- Password hashing and security middleware.
- API search, filtering, sorting and pagination.
- Input validation and centralized error handling.
- API documentation using Swagger.
- API testing using Postman.
- Environment configuration and cloud deployment.
- Version control using Git and GitHub.

## 🔮 Future Enhancements

- Frontend task management dashboard.
- Task reminders and notifications.
- Advanced analytics and visual reporting.
- Automated API testing.
- Role-based access control.
- Task collaboration and sharing.

## 👩‍💻 About the Developer

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

Interested in backend development, data analytics and building practical technology solutions.

### Connect With Me

<p align="left">
  <a href="https://github.com/kukatireshmitha986-create">
    <img src="https://img.shields.io/badge/GitHub-Visit_Profile-181717?style=for-the-badge&logo=github" alt="GitHub Profile"/>
  </a>
  <a href="https://linkedin.com/in/kukati-reshmitha-724686335">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn Profile"/>
  </a>
</p>

---

<p align="center">
  <strong>⚡ TaskFlow Pro — Plan Smarter. Organize Better. Get Things Done.</strong>
</p>

<p align="center">
  Built with Node.js, Express.js and MongoDB ❤️
</p>

<p align="center">
  ⭐ If you find this project interesting, consider giving it a star!
</p>

## 🤖 AI Usage Disclosure

AI tools, including ChatGPT, were used during the development of this project for coding guidance, debugging assistance, understanding backend concepts, improving error handling, and preparing project documentation.

All implementation decisions were reviewed, and the application and API endpoints were tested by the developer using Postman. The developer is responsible for understanding and explaining the submitted code.
