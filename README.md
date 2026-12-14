# 🚀 TaskFlow Pro – Task Management REST API

### A Secure, Scalable and Well-Documented Task Management Backend

**TaskFlow Pro** is a RESTful Task Management API built using Node.js, Express.js and MongoDB. It provides secure user authentication, task management, advanced filtering, search, pagination and interactive API documentation.

Designed with authentication, validation, error handling and maintainable backend architecture, TaskFlow Pro demonstrates practical REST API development skills.

<p align="center">
  <a href="https://taskflow-pro-60ta.onrender.com/">
    <img src="https://img.shields.io/badge/Live_API-Online-brightgreen?style=for-the-badge&logo=render" alt="Live API"/>
  </a>
  <a href="https://taskflow-pro-60ta.onrender.com/api-docs">
    <img src="https://img.shields.io/badge/Swagger-API_Docs-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger Documentation"/>
  </a>
  <a href="https://github.com/kukatireshmitha986-create/TaskFlow-Pro">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub Repository"/>
  </a>
</p>

---

## 📌 Table of Contents

- Overview
- Key Features
- Technology Stack
- System Architecture
- Project Structure
- API Endpoints
- API Documentation
- Screenshots
- Installation and Setup
- Environment Variables
- Deployment
- Security
- Future Enhancements
- Skills Demonstrated
- Author

---

## 📖 Overview

TaskFlow Pro is designed to simplify task management through a secure and structured backend system.

Users can register, log in and manage their personal tasks through RESTful API endpoints. The application uses JWT authentication to protect private routes and MongoDB to store user and task information.

The project follows a modular backend structure that separates routes, controllers, models, middleware and configuration.

## ✨ Key Features

| Feature | Description |
|---|---|
| User Authentication | Secure registration and login |
| JWT Authorization | Token-based access to protected routes |
| Password Security | Password hashing using bcrypt |
| Task Management | Create, read, update and delete tasks |
| Task Ownership | Users manage their own tasks |
| Search | Search tasks by title |
| Filtering | Filter by status, priority and category |
| Sorting | Organize task results |
| Pagination | Retrieve records in manageable pages |
| Task Statistics | View task summary information |
| Overdue Tasks | Identify overdue tasks |
| Input Validation | Validate incoming request data |
| Error Handling | Centralized API error responses |
| API Documentation | Interactive Swagger UI |
| Rate Limiting | Limit excessive API requests |

## 🛠️ Technology Stack

### Backend
- Node.js
- Express.js
- JavaScript

### Database
- MongoDB
- Mongoose

### Authentication and Security
- JSON Web Token (JWT)
- bcrypt
- Helmet
- CORS
- Express Rate Limit

### API Testing and Documentation
- Postman
- Swagger UI

### Deployment and Development
- Render
- MongoDB Atlas
- Git
- GitHub
- Nodemon

## 🏗️ System Architecture

The application follows a modular REST API architecture.

```text
                  CLIENT
                    |
                    v
             EXPRESS SERVER
                    |
          ---------------------
          |                   |
          v                   v
      AUTH ROUTES         TASK ROUTES
          |                   |
          v                   v
    AUTH CONTROLLER    TASK CONTROLLER
          |                   |
          v                   v
     USER MODEL          TASK MODEL
          |                   |
          ---------+----------
                   |
                   v
              MONGODB
```

### Architecture Components

- **Routes:** Define API endpoints.
- **Controllers:** Handle application logic.
- **Models:** Define MongoDB data structures.
- **Middleware:** Handle authentication, validation and errors.
- **Configuration:** Manage database connectivity.
- **Documentation:** Provides Swagger API specifications.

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

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Task Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Task Query Parameters

The task listing endpoint supports:

| Parameter | Purpose |
|---|---|
| `status` | Filter by task status |
| `priority` | Filter by task priority |
| `category` | Filter by task category |
| `search` | Search tasks by title |
| `sort` | Sort task results |
| `page` | Select the result page |
| `limit` | Set the number of results |

*Protected endpoints require a valid JWT Bearer token.*

## 📚 API Documentation

Explore and test the available API endpoints using the interactive Swagger documentation.

**Live Swagger Documentation:**

https://taskflow-pro-60ta.onrender.com/api-docs

## 📸 Project Screenshots

### 1. Swagger API Documentation

The interactive Swagger interface provides an overview of API endpoints and allows users to test API operations.

![TaskFlow Pro Swagger Documentation](screenshots/swagger.png)

### 2. Postman API Testing

Postman is used to test API requests, authentication and successful responses.

![TaskFlow Pro Postman Testing](screenshots/postman.png)

## ⚙️ Installation and Setup

Follow these steps to run TaskFlow Pro locally.

### 1. Clone the Repository

```bash
git clone https://github.com/kukatireshmitha986-create/TaskFlow-Pro.git
```

### 2. Navigate to the Project

```bash
cd TaskFlow-Pro
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your own configuration.

### 5. Start the Server

For development:

```bash
npm run dev
```

Or:

```bash
npm start
```

### 6. Access the API

```text
http://localhost:5000
```

Swagger documentation:

```text
http://localhost:5000/api-docs
```

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used for JWT signing |

**Important:** Never commit your `.env` file or expose database credentials and authentication secrets publicly.

## ☁️ Deployment

TaskFlow Pro is deployed using:

- **Backend Hosting:** Render
- **Database Hosting:** MongoDB Atlas
- **Source Code Management:** GitHub

### Live Project Links

- **Live API:** https://taskflow-pro-60ta.onrender.com/
- **Swagger Documentation:** https://taskflow-pro-60ta.onrender.com/api-docs
- **GitHub Repository:** https://github.com/kukatireshmitha986-create/TaskFlow-Pro

*Note: The first request after a period of inactivity may take some time because of Render's free-instance sleep behavior.*

## 🛡️ Security Implementation

- JWT-based authentication for protected routes.
- Password hashing with bcrypt.
- Helmet security headers.
- CORS configuration.
- Rate limiting for API requests.
- Request payload size restrictions.
- Input validation and centralized error handling.
- User-specific task access.

## 🔮 Future Enhancements

- Task reminders and notifications.
- Task collaboration and sharing.
- Dashboard analytics.
- Role-based access control.
- Automated API testing.
- Frontend integration.

## 💡 Skills Demonstrated

Through this project, I gained practical experience in:

- RESTful API development
- Backend application architecture
- Node.js and Express.js
- MongoDB and Mongoose
- JWT authentication and authorization
- CRUD operations
- API testing using Postman
- API documentation using Swagger
- Backend security practices
- Git and GitHub
- Cloud deployment using Render

## 👩‍💻 Author

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

### Connect With Me

- **GitHub:** [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- **LinkedIn:** [Connect with me](https://linkedin.com/in/kukati-reshmitha-724686335)

---

<p align="center">
  <b>Built with ❤️ using Node.js, Express.js and MongoDB</b>
</p>

<p align="center">
  ⭐ If you find this project interesting, consider giving it a star!
</p>
