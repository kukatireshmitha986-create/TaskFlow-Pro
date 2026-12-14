# ⚡ TaskFlow Pro

### Secure Task Management REST API

<p align="center">
  <strong>Plan smarter. Organize better. Get things done.</strong>
  <br/>
  A backend API for secure task organization, tracking and management.
</p>

<p align="center">
  <a href="https://taskflow-pro-60ta.onrender.com">
    <img src="https://img.shields.io/badge/LIVE_API-Visit_Project-16A34A?style=for-the-badge&logo=render&logoColor=white" alt="Live API"/>
  </a>
  <a href="https://taskflow-pro-60ta.onrender.com/api-docs">
    <img src="https://img.shields.io/badge/SWAGGER-API_Documentation-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger"/>
  </a>
  <a href="https://github.com/kukatireshmitha986-create/TaskFlow-Pro">
    <img src="https://img.shields.io/badge/GITHUB-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Runtime-339933?style=flat-square&logo=node.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express.js-Framework-000000?style=flat-square&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white"/>
  <img src="https://img.shields.io/badge/JWT-Authentication-000000?style=flat-square&logo=jsonwebtokens&logoColor=white"/>
  <img src="https://img.shields.io/badge/Swagger-API_Docs-85EA2D?style=flat-square&logo=swagger&logoColor=black"/>
  <img src="https://img.shields.io/badge/Render-Deployment-46E3B7?style=flat-square&logo=render&logoColor=black"/>
</p>

---

## 🚀 Project Overview

**TaskFlow Pro** is a secure Task Management REST API developed using Node.js, Express.js and MongoDB.

The application allows authenticated users to create, retrieve, update, delete, search and organize their personal tasks through RESTful API endpoints.

It goes beyond basic CRUD operations by implementing JWT authentication, user-specific task authorization, filtering, sorting, pagination, task statistics and overdue task retrieval.

The project also includes interactive Swagger API documentation, a Postman collection and cloud deployment.

## 🎯 Key Features

| Feature | Description |
|---|---|
| User Authentication | Registration and login using JWT |
| Password Security | Password hashing with bcrypt |
| Authorization | User-specific task ownership |
| Task Management | Create, read, update and delete tasks |
| Task Filtering | Filter by status, priority and category |
| Search | Search tasks by title |
| Sorting | Organize task results |
| Pagination | Retrieve results in manageable pages |
| Task Statistics | Retrieve task summary information |
| Overdue Tasks | Identify overdue tasks |
| Validation | Validate incoming API requests |
| Error Handling | Centralized error-handling middleware |
| API Documentation | Interactive Swagger UI |
| API Testing | Postman collection |
| Deployment | Render and MongoDB Atlas |

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token |
| Password Hashing | bcrypt |
| Security Middleware | Helmet |
| Request Rate Limiting | express-rate-limit |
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
                   Helmet / CORS / Rate Limit
                            |
                +-----------+-----------+
                |                       |
                v                       v
          AUTH ROUTES              TASK ROUTES
                |                       |
                v                       v
        AUTH CONTROLLER          TASK CONTROLLER
                |                       |
                v                       v
           USER MODEL              TASK MODEL
                |                       |
                +-----------+-----------+
                            |
                            v
                       MONGODB ATLAS
```

## 📁 Project Structure

The following structure reflects the folders and files visible in the GitHub repository and the Swagger configuration referenced by `server.js`.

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
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── server.js
└── README.md
```

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

### Task Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve personal tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Retrieve task statistics |
| GET | `/api/tasks/overdue` | Retrieve overdue tasks |

### Search and Filtering

The task listing endpoint supports these query parameters:

| Parameter | Description |
|---|---|
| `status` | Filter by task status |
| `priority` | Filter by priority |
| `category` | Filter by category |
| `search` | Search tasks by title |
| `sort` | Sort task results |
| `page` | Select the result page |
| `limit` | Set the number of results |

Example:

```http
GET /api/tasks?status=Pending&priority=High
```

## 🔐 Authentication and Security

TaskFlow Pro uses JWT-based authentication to protect task management operations.

**Authentication workflow:**

1. A user registers with account details.
2. The password is hashed using bcrypt.
3. The user logs in with valid credentials.
4. The API returns an authentication token.
5. The token is supplied with protected requests.
6. The server verifies the token and identifies the authenticated user.
7. Task operations are restricted to that user's records.

Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Additional security measures include Helmet security headers, API rate limiting, environment-based configuration and centralized error handling.

## 📘 Interactive API Documentation

Explore the API using the deployed Swagger interface.

<p align="center">
  <a href="https://taskflow-pro-60ta.onrender.com/api-docs">
    <img src="https://img.shields.io/badge/EXPLORE_API-Open_Swagger_UI-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Explore Swagger API"/>
  </a>
</p>

Swagger UI allows developers to explore endpoints, inspect request formats, authorize protected requests and test API operations.

## 🧪 API Testing with Postman

The project includes a Postman collection:

`postman/TaskFlow Pro API.postman_collection.json`

It covers API operations and testing scenarios such as:

- User registration and login.
- Task creation and retrieval.
- Task updates and deletion.
- Search and filtering.
- Sorting and pagination.
- Task statistics and overdue tasks.
- Authentication and validation scenarios.

## ⚙️ Installation and Local Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account or a MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/kukatireshmitha986-create/TaskFlow-Pro.git
```

### 2. Navigate to the project

```bash
cd TaskFlow-Pro
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d
```

**Security:** Never upload your `.env` file, database credentials or JWT secrets to GitHub.

### 5. Start the development server

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

## ☁️ Live Deployment

| Component | Platform |
|---|---|
| Backend API | Render |
| Database | MongoDB Atlas |
| API Documentation | Swagger UI |

- **Live API:** https://taskflow-pro-60ta.onrender.com
- **Swagger Documentation:** https://taskflow-pro-60ta.onrender.com/api-docs

## 💡 Skills Demonstrated

This project demonstrates practical experience with:

- Backend development using Node.js and Express.js.
- RESTful API design and CRUD operations.
- MongoDB database integration using Mongoose.
- JWT authentication and authorization.
- Password hashing and security middleware.
- Express middleware and centralized error handling.
- API filtering, searching, sorting and pagination.
- API documentation using Swagger.
- API testing using Postman.
- Environment configuration and cloud deployment.
- Git and GitHub version control.

## 🔮 Future Enhancements

- Frontend task management dashboard.
- Task reminders and notifications.
- Advanced analytics and visual reporting.
- Automated API testing.
- Role-based access control.

## 👩‍💻 Developer

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

Interested in backend development, data analytics and building practical technology solutions.

<p align="left">
  <a href="https://github.com/kukatireshmitha986-create">
    <img src="https://img.shields.io/badge/GitHub-Visit_Profile-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
  <a href="https://linkedin.com/in/kukati-reshmitha-724686335">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
</p>

---

<p align="center">
  <strong>⚡ TaskFlow Pro — Organize Work. Manage Tasks. Stay Productive.</strong>
  <br/>
  <sub>Built with Node.js, Express.js and MongoDB.</sub>
</p>
