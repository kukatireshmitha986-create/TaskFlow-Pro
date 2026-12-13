# 🚀 TaskFlow Pro – Task Management REST API

<p align="center">
  <b>A scalable and production-deployed REST API for managing tasks efficiently.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-24.x-green?logo=node.js" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-Backend-black?logo=express" alt="Express"/>
  <img src="https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Mongoose-ODM-red?logo=mongoose" alt="Mongoose"/>
  <img src="https://img.shields.io/badge/Swagger-API%20Docs-brightgreen?logo=swagger" alt="Swagger"/>
  <img src="https://img.shields.io/badge/Render-Deployed-purple?logo=render" alt="Render"/>
</p>

---

## 🌐 Live Demo

| Resource | Link |
|---|---|
| **Live API** | [TaskFlow Pro](https://taskflow-pro-60ta.onrender.com) |
| **Swagger API Documentation** | [Explore API Documentation](https://taskflow-pro-60ta.onrender.com/api-docs) |
| **GitHub Repository** | [View Source Code](https://github.com/kukatireshmitha986-create/TaskFlow-Pro) |

The application is deployed on Render and connected to MongoDB Atlas for cloud database storage.

> Note: The free hosting instance may sleep after inactivity. The first request after a period of inactivity may take longer to respond.

## 📌 Project Overview

**TaskFlow Pro** is a backend-focused Task Management REST API developed using Node.js, Express.js, and MongoDB.

It provides a structured way to create, retrieve, update, delete, organize, search, filter, sort, and track tasks through RESTful endpoints.

The project follows a modular backend architecture with separate models, controllers, routes, configuration, and middleware.

It also includes interactive Swagger documentation and a Postman collection for API testing.

## ✨ Key Features

### 📋 Task Management
- Create new tasks.
- Retrieve all tasks.
- Retrieve individual tasks by ID.
- Update existing tasks.
- Delete tasks.
- Track task creation and modification timestamps.

### 🎯 Task Organization
- Task status: Pending, In Progress, Completed.
- Task priority: Low, Medium, High.
- Task categories: Personal, Work, Study, Project, Other.
- Optional task descriptions and due dates.

### 🔍 Advanced API Functionality
- Filter tasks by status.
- Filter tasks by priority.
- Filter tasks by category.
- Search tasks by title.
- Sort tasks by creation date and due date.
- Pagination with configurable page and limit.
- Task statistics and completion percentage.
- Retrieve overdue tasks.

### 🛡️ Security and Reliability
- Helmet security headers.
- CORS configuration.
- API rate limiting.
- Environment variable configuration.
- Input validation.
- Centralized error handling.
- MongoDB schema validation.
- Appropriate HTTP response status codes.

### 📚 API Documentation
- Interactive Swagger UI.
- OpenAPI-based documentation.
- Postman collection for endpoint testing.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Documentation | Swagger / OpenAPI |
| Security | Helmet, CORS, Express Rate Limit |
| Environment Configuration | dotenv |
| API Testing | Postman, Swagger UI |
| Deployment | Render |
| Version Control | Git and GitHub |

## 🏗️ System Architecture

```text
             Client / Postman / Swagger
                       |
                       |
                       v
              Express.js Server
                       |
             Security Middleware
                       |
          +------------+------------+
          |                         |
          v                         v
     Task Routes              Error Handling
          |
          v
     Controllers
          |
          v
     Mongoose Models
          |
          v
       MongoDB Atlas
```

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
│   ├── taskModel.js
│   └── userModel.js
│
├── postman/
│   └── TaskFlow Pro API.postman_collection.json
│
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── utils/
│   └── asyncHandler.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## 📊 Task Data Model

Each task contains the following fields:

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique task identifier |
| `title` | String | Required task title |
| `description` | String | Optional task description |
| `status` | String | Pending, In Progress, Completed |
| `priority` | String | Low, Medium, High |
| `dueDate` | Date | Optional task deadline |
| `category` | String | Personal, Work, Study, Project, Other |
| `createdAt` | Date | Task creation timestamp |
| `updatedAt` | Date | Last modification timestamp |

## 🔗 REST API Endpoints

**Base URL:**

```text
https://taskflow-pro-60ta.onrender.com
```

### General

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome and health response |

### Task CRUD Operations

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PATCH | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Advanced Operations

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks/stats` | Retrieve task statistics |
| GET | `/api/tasks/overdue` | Retrieve overdue tasks |

### Query Parameters

| Parameter | Example | Purpose |
|---|---|---|
| `status` | `?status=Pending` | Filter by status |
| `priority` | `?priority=High` | Filter by priority |
| `category` | `?category=Study` | Filter by category |
| `search` | `?search=project` | Search task titles |
| `sort` | `?sort=latest` | Sort tasks |
| `page` | `?page=1` | Select page |
| `limit` | `?limit=10` | Set page size |

**Supported sorting values:**
- `latest`
- `oldest`
- `dueDate`
- `latestDueDate`

### Example API Requests

Retrieve all tasks:

```http
GET /api/tasks
```

Filter completed tasks:

```http
GET /api/tasks?status=Completed
```

Find high-priority tasks:

```http
GET /api/tasks?priority=High
```

Search tasks:

```http
GET /api/tasks?search=project
```

Retrieve paginated tasks:

```http
GET /api/tasks?page=1&limit=10
```

Retrieve statistics:

```http
GET /api/tasks/stats
```

## 🧪 API Testing

The project includes a Postman collection containing requests for:

- Creating tasks.
- Retrieving tasks.
- Updating tasks.
- Deleting tasks.
- Filtering and searching.
- Sorting and pagination.
- Task statistics.
- Overdue tasks.
- Invalid input validation.
- Error and invalid ID handling.

**Swagger Documentation:**  
[https://taskflow-pro-60ta.onrender.com/api-docs](https://taskflow-pro-60ta.onrender.com/api-docs)

**Postman Collection:**  
`postman/TaskFlow Pro API.postman_collection.json`

## ⚙️ Installation and Local Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git
- Postman (optional)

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

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
```

Replace the placeholder values with your own configuration. Never commit `.env` or expose database credentials.

### 5. Start the Development Server

```bash
npm run dev
```

### 6. Start the Production Server

```bash
npm start
```

**Local API:**

```text
http://localhost:5000
```

**Local Swagger Documentation:**

```text
http://localhost:5000/api-docs
```

## ☁️ Deployment

TaskFlow Pro is deployed using:

- **Backend Hosting:** Render
- **Cloud Database:** MongoDB Atlas
- **Source Code:** GitHub

### Deployment Configuration

| Setting | Configuration |
|---|---|
| Runtime | Node.js |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Environment | Production |
| Database | MongoDB Atlas |

Sensitive environment variables are configured through Render's Environment settings rather than committed to the repository.

## 🧠 Learning Outcomes

Through this project, I gained practical experience in:

- Developing RESTful APIs using Express.js.
- Connecting Node.js applications to MongoDB Atlas.
- Designing MongoDB schemas using Mongoose.
- Implementing CRUD operations.
- Building modular backend architectures.
- Working with HTTP methods and status codes.
- Implementing filtering, searching, sorting, and pagination.
- Handling errors and validating API inputs.
- Securing APIs using middleware.
- Documenting APIs with Swagger.
- Testing endpoints using Postman.
- Deploying backend applications to Render.
- Managing source code using Git and GitHub.

## 🚀 Future Enhancements

- Complete JWT-based user authentication.
- User-specific task management.
- Role-based authorization.
- Automated testing.
- Advanced analytics and reporting.
- Frontend dashboard integration.

## 👩‍💻 Author

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science  
Aspiring Data Analyst | AI & ML Enthusiast | Backend Development Learner

- **GitHub:** [@kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- **LinkedIn:** [Connect with me](https://linkedin.com/in/kukati-reshmitha-724686335)

---

<p align="center">
  <b>Built with curiosity, consistency, and a passion for learning.</b>
</p>

<p align="center">
  ⭐ If you find this project interesting, consider giving the repository a star!
</p>
