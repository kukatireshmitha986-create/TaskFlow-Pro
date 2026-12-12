# TaskFlow Pro – Task Management REST API

A powerful and scalable REST API for managing daily tasks, built using **Node.js, Express.js, MongoDB, and Mongoose**. TaskFlow Pro provides complete task management functionality with advanced filtering, searching, sorting, pagination, analytics, and interactive API documentation.

## Overview

TaskFlow Pro is a backend application designed to simplify task organization and tracking. It follows a structured REST API architecture and includes input validation, centralized error handling, security middleware, and MongoDB database integration.

## Key Features

- **Create Tasks:** Create tasks with title, description, status, priority, category, and due date.
- **Read Tasks:** Retrieve all tasks or fetch an individual task by ID.
- **Update Tasks:** Modify existing task information.
- **Delete Tasks:** Remove tasks from the database.
- **Advanced Filtering:** Filter tasks by status, priority, and category.
- **Search:** Search tasks by title.
- **Sorting:** Sort tasks by creation date and due date.
- **Pagination:** Retrieve tasks in manageable pages.
- **Task Analytics:** View task statistics and completion percentage.
- **Overdue Tracking:** Identify overdue tasks that are not completed.
- **Input Validation:** Validate task fields and reject invalid data.
- **Centralized Error Handling:** Consistent error responses for API failures.
- **Swagger Documentation:** Explore and test API endpoints interactively.
- **Security:** Helmet, CORS, rate limiting, and environment-based configuration.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Swagger UI | API documentation |
| Swagger UI Express | Documentation interface |
| Helmet | HTTP security headers |
| CORS | Cross-origin resource sharing |
| express-rate-limit | API rate limiting |
| dotenv | Environment configuration |
| Postman | API testing |
| Git & GitHub | Version control |

## Project Structure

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

## Task Properties

| Field | Description |
|---|---|
| `_id` | Unique task identifier |
| `title` | Required task title |
| `description` | Optional task description |
| `status` | Pending, In Progress, Completed |
| `priority` | Low, Medium, High |
| `dueDate` | Optional task deadline |
| `category` | Personal, Work, Study, Project, Other |
| `createdAt` | Task creation timestamp |
| `updatedAt` | Last update timestamp |

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome page |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |
| GET | `/api/tasks/overdue` | Get overdue tasks |

### Query Parameters

The task listing endpoint supports:

- `status` – Filter by task status.
- `priority` – Filter by task priority.
- `category` – Filter by category.
- `search` – Search by task title.
- `sort` – Sort by `latest`, `oldest`, `dueDate`, or `latestDueDate`.
- `page` – Select the page number.
- `limit` – Set the number of tasks per page (maximum 100).

Example:

```http
GET /api/tasks?status=Pending&priority=High&page=1&limit=10
```

## API Documentation

TaskFlow Pro includes interactive Swagger documentation.

After starting the server, visit:

```text
http://localhost:5000/api-docs
```

Use Swagger UI to explore endpoints, provide request data, execute API calls, and inspect responses.

## Installation and Setup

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

Create a `.env` file in the root directory using `.env.example` as a template.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

Replace the placeholder values with your own configuration. Never upload your `.env` file or database credentials to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

## API Testing

The project includes a Postman collection containing requests for API testing.

Collection location:

```text
postman/TaskFlow Pro API.postman_collection.json
```

Import this collection into Postman to test the available endpoints and their responses.

## Error Handling and Validation

The API handles common errors, including:

- Missing required task title.
- Invalid task status.
- Invalid task priority.
- Invalid category.
- Invalid task ID.
- Task not found.
- Invalid sorting parameters.
- Invalid pagination parameters.
- Malformed JSON request bodies.
- Unknown routes.

## Future Enhancements

- JWT-based user authentication and authorization.
- User-specific task management.
- Role-based access control.
- Email and deadline notifications.
- Dashboard with visual task analytics.
- Automated testing with Jest and Supertest.
- Cloud deployment and monitoring.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building RESTful APIs using Express.js.
- Designing MongoDB schemas with Mongoose.
- Implementing CRUD operations.
- Handling API requests, responses, and errors.
- Implementing filtering, searching, sorting, and pagination.
- Integrating Swagger for API documentation.
- Testing endpoints using Postman.
- Managing environment variables and Git version control.

## Author

**K. Reshmitha**

B.Tech – Artificial Intelligence and Data Science

GitHub: [kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)

LinkedIn: [Connect on LinkedIn](https://linkedin.com/in/kukati-reshmitha-724686335)

---

⭐ If you find this project useful, consider giving it a star!

**Built with Node.js, Express.js, and MongoDB.**
