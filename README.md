# 🚀 TaskFlow Pro – Task Management REST API

<p align="center">
  <strong>A secure REST API for task management, built with Node.js, Express.js and MongoDB.</strong>
</p>

<p align="center">
  <a href="https://taskflow-pro-60ta.onrender.com">Live API</a> •
  <a href="https://taskflow-pro-60ta.onrender.com/api-docs">Swagger Documentation</a> •
  <a href="https://github.com/kukatireshmitha986-create/TaskFlow-Pro">GitHub Repository</a>
</p>

---

## 📌 Project Overview

**TaskFlow Pro** is a backend Task Management REST API developed using Node.js, Express.js, and MongoDB.

The application allows registered users to securely create, view, update, organize, and delete their personal tasks. It includes JWT-based authentication, password hashing, task filtering, searching, sorting, pagination, and task statistics.

The API is documented with Swagger UI, tested using Postman, and deployed on Render with MongoDB Atlas as its database.

## ✨ Features

- 🔐 User registration and login with JWT authentication.
- 🔒 Secure password hashing using bcrypt.
- 👤 User-specific task access and authorization.
- ➕ Create new tasks.
- 📋 Retrieve all tasks and individual tasks.
- ✏️ Update existing tasks.
- 🗑️ Delete tasks.
- 🎯 Filter tasks by status, priority, and category.
- 🔎 Search tasks by title.
- ↕️ Sort task results.
- 📄 Pagination for task retrieval.
- 📊 Task statistics.
- ⏰ Retrieve overdue tasks.
- 🛡️ Input validation and centralized error handling.
- 📘 Interactive API documentation using Swagger UI.
- ☁️ Cloud deployment using Render and MongoDB Atlas.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend REST API framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JSON Web Token (JWT) | Authentication |
| bcrypt | Password hashing |
| Swagger UI | API documentation |
| Postman | API testing |
| Render | Backend deployment |
| MongoDB Atlas | Cloud database |
| Git & GitHub | Version control |

## 🏗️ Project Structure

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

## 🔗 API Endpoints

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

### Task Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks for the authenticated user |
| GET | `/api/tasks/stats` | Get task statistics |
| GET | `/api/tasks/overdue` | Get overdue tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Task Query Capabilities

The task listing endpoint supports:

- `status` – Filter tasks by status.
- `priority` – Filter tasks by priority.
- `category` – Filter tasks by category.
- `search` – Search tasks by title.
- `sort` – Sort task results.
- `page` – Select the page number.
- `limit` – Set the number of results per page.

Example:

```http
GET /api/tasks?status=Pending&priority=High
```

## 🔐 Authentication & Security

TaskFlow Pro uses JWT authentication to protect task-related endpoints.

**Authentication workflow:**

1. A user registers with their account details.
2. The password is hashed using bcrypt before storage.
3. The user logs in with their credentials.
4. The API returns a JWT token.
5. The token is included in the Authorization header for protected requests.
6. The server verifies the token and restricts task access to the authenticated user.

Example authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Each user's task operations are restricted to their own account.

## 📘 API Documentation

Explore and test the API through the interactive Swagger interface:

**[Open TaskFlow Pro Swagger Documentation](https://taskflow-pro-60ta.onrender.com/api-docs)**

The documentation provides endpoint details, request parameters, authentication support, and response information.

## 🧪 API Testing with Postman

A Postman collection is included in the repository:

`postman/TaskFlow Pro API.postman_collection.json`

It contains requests for:

- User registration and login.
- Creating, retrieving, updating, and deleting tasks.
- Filtering and searching tasks.
- Sorting and pagination.
- Task statistics and overdue tasks.
- Authentication and validation scenarios.

Import the collection into Postman to explore and test the API.

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/kukatireshmitha986-create/TaskFlow-Pro.git
```

### 2. Navigate to the project directory

```bash
cd TaskFlow-Pro
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d
```

**Security note:** Never upload your `.env` file, MongoDB credentials, or JWT secret to GitHub.

### 5. Run the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:5000
```

## ☁️ Live Deployment

| Service | Link |
|---|---|
| Live Backend API | https://taskflow-pro-60ta.onrender.com |
| Swagger Documentation | https://taskflow-pro-60ta.onrender.com/api-docs |
| MongoDB Database | MongoDB Atlas |
| Hosting Platform | Render |

## 🎯 Key Learning Outcomes

Through this project, I gained practical experience in:

- Developing RESTful APIs using Node.js and Express.js.
- Implementing CRUD operations.
- Designing MongoDB schemas using Mongoose.
- Implementing JWT authentication and authorization.
- Securing passwords with bcrypt.
- Building reusable Express middleware.
- Handling API errors and validating requests.
- Testing APIs using Postman.
- Documenting APIs using Swagger.
- Deploying backend applications using Render.
- Connecting applications to MongoDB Atlas.

## 🔮 Future Enhancements

- Task reminder and notification system.
- Frontend dashboard integration.
- Advanced analytics and reporting.
- Automated API testing.
- Role-based access control.

## 👩‍💻 Author

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

- **GitHub:** [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- **LinkedIn:** [Connect on LinkedIn](https://linkedin.com/in/kukati-reshmitha-724686335)

---

<p align="center">
  <strong>Built with ❤️ using Node.js, Express.js and MongoDB</strong>
</p>
