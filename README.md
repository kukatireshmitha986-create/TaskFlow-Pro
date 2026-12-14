# ⚡ TaskFlow Pro

### Secure • Scalable • RESTful Task Management API

**Organize Work. Manage Tasks. Stay Productive.**

<p align="center">
  <a href="https://taskflow-pro-60ta.onrender.com/">
    <img src="https://img.shields.io/badge/Live_API-Available-brightgreen?style=for-the-badge&logo=render" alt="Live API"/>
  </a>
  <a href="https://taskflow-pro-60ta.onrender.com/api-docs">
    <img src="https://img.shields.io/badge/Swagger-Documentation-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger"/>
  </a>
  <a href="https://github.com/kukatireshmitha986-create/TaskFlow-Pro">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-Framework-black?logo=express" alt="Express"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/JWT-Authentication-purple?logo=jsonwebtokens" alt="JWT"/>
  <img src="https://img.shields.io/badge/Postman-API_Testing-FF6C37?logo=postman&logoColor=white" alt="Postman"/>
</p>

---

## 🚀 Project Overview

**TaskFlow Pro** is a secure and feature-rich Task Management REST API developed using **Node.js, Express.js and MongoDB**.

It provides a structured backend solution that enables authenticated users to manage their personal tasks through RESTful API operations.

Going beyond basic CRUD functionality, the application implements JWT authentication, user-specific authorization, advanced task filtering, search, sorting, pagination, task statistics and overdue task tracking.

The project also integrates Swagger for interactive API documentation, Postman for API testing, and Render for cloud deployment.

## 🎯 Key Features

| Feature | Description |
|---|---|
| 🔐 User Authentication | User registration and login |
| 🛡️ JWT Authorization | Secure access to protected endpoints |
| 🔑 Password Hashing | Password protection using bcrypt |
| 📝 Task Management | Create, retrieve, update and delete tasks |
| 👤 Task Ownership | User-specific task access |
| 🔎 Search | Search tasks by title |
| 🎯 Filtering | Filter by status, priority and category |
| ↕️ Sorting | Organize task results |
| 📄 Pagination | Retrieve results in manageable pages |
| 📊 Task Statistics | Retrieve task summary information |
| ⏰ Overdue Tasks | Retrieve overdue tasks |
| ✅ Validation | Validate incoming API requests |
| ⚠️ Error Handling | Centralized error-handling middleware |
| 📘 Swagger Documentation | Interactive API documentation |
| 🧪 Postman Testing | API testing collection |
| 🚀 Cloud Deployment | Hosted using Render and MongoDB Atlas |

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Programming Language | JavaScript |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcrypt |
| Security Middleware | Helmet, CORS |
| Rate Limiting | express-rate-limit |
| API Documentation | Swagger UI |
| API Testing | Postman |
| Deployment | Render |
| Version Control | Git and GitHub |

## 🏗️ Application Architecture

TaskFlow Pro follows a modular backend architecture that separates API routes, business logic, database models and middleware.

```text
                 CLIENT / POSTMAN / SWAGGER
                            |
                            v
                     EXPRESS SERVER
                            |
                            v
                  SECURITY MIDDLEWARE
                 Helmet / CORS / Rate Limit
                            |
                 +----------+----------+
                 |                     |
                 v                     v
             AUTH ROUTES           TASK ROUTES
                 |                     |
                 v                     v
          AUTH CONTROLLER       TASK CONTROLLER
                 |                     |
                 v                     v
             USER MODEL           TASK MODEL
                 |                     |
                 +----------+----------+
                            |
                            v
                       MONGODB
```

### Architecture Components

- **Routes:** Define authentication and task API endpoints.
- **Controllers:** Handle application logic and API operations.
- **Models:** Define database schemas using Mongoose.
- **Middleware:** Manage authentication, security and error handling.
- **Configuration:** Handle database connectivity.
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

The task listing endpoint supports the following query parameters:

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

TaskFlow Pro implements token-based authentication and security measures to protect user data and API operations.

### Authentication Workflow

1. A user registers with account details.
2. The password is hashed using bcrypt.
3. The user logs in with valid credentials.
4. The API generates an authentication token.
5. The token is included in protected API requests.
6. The server verifies the token.
7. Users can access only their authorized task records.

**Authorization Header:**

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

## 📘 Interactive API Documentation

Explore and test API endpoints through the interactive Swagger interface.

<details>
<summary><b>View Swagger Documentation</b></summary>

[Open TaskFlow Pro – Swagger UI](https://taskflow-pro-60ta.onrender.com/api-docs)

</details>

**Live Documentation:** [https://taskflow-pro-60ta.onrender.com/api-docs](https://taskflow-pro-60ta.onrender.com/api-docs)

## 🧪 API Testing with Postman

The project includes a Postman collection for testing authentication and task management operations.

**Testing coverage includes:**

- User registration and login.
- Task creation and retrieval.
- Task updates and deletion.
- Search and filtering.
- Sorting and pagination.
- Task statistics and overdue tasks.
- Authentication and validation scenarios.

**Collection location:** `postman/TaskFlow Pro API.postman_collection.json`

## 📸 Project Screenshots

### 1. Swagger API Documentation

Interactive API documentation displaying available endpoints and request operations.

![TaskFlow Pro Swagger UI](screenshots/swagger.png)

### 2. Postman API Testing

API testing through Postman with request details and successful response output.

![TaskFlow Pro Postman Testing](screenshots/postman.png)

## ⚙️ Installation and Local Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account or MongoDB instance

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
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d
```

Replace the placeholder values with your own configuration.

**Important:** Never upload `.env` files, database credentials or JWT secrets to GitHub.

### Step 5: Start the Development Server

```bash
npm run dev
```

Or start the application using:

```bash
npm start
```

### Step 6: Access the Application

Local API:

```text
http://localhost:5000
```

Local Swagger Documentation:

```text
http://localhost:5000/api-docs
```

## ☁️ Live Deployment

TaskFlow Pro is deployed using cloud-based services.

| Component | Platform |
|---|---|
| Backend API | Render |
| Database | MongoDB Atlas |
| API Documentation | Swagger UI |
| Source Code | GitHub |

### Explore the Live Project

- 🚀 [Live API](https://taskflow-pro-60ta.onrender.com/)
- 📘 [Swagger Documentation](https://taskflow-pro-60ta.onrender.com/api-docs)
- 💻 [GitHub Repository](https://github.com/kukatireshmitha986-create/TaskFlow-Pro)

*Note: The first request after a period of inactivity may take some time because of Render's free-instance sleep behavior.*

## 💡 Technical Skills Demonstrated

This project demonstrates practical experience in:

- Backend development using Node.js and Express.js.
- RESTful API design and implementation.
- CRUD operations and API architecture.
- MongoDB database integration using Mongoose.
- JWT authentication and authorization.
- Password hashing and security middleware.
- Search, filtering, sorting and pagination.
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

## 👩‍💻 About the Developer

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

Interested in backend development, data analytics and building practical technology solutions.

### Connect With Me

<p>
  <a href="https://github.com/kukatireshmitha986-create">
    <img src="https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github" alt="GitHub Profile"/>
  </a>
  <a href="https://linkedin.com/in/kukati-reshmitha-724686335">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn Profile"/>
  </a>
</p>

---

<p align="center">
  <b>⚡ TaskFlow Pro — Organize Work. Manage Tasks. Stay Productive.</b>
</p>

<p align="center">
  Built with Node.js, Express.js and MongoDB ❤️
</p>

<p align="center">
  ⭐ If you find this project interesting, consider giving it a star!
</p>
