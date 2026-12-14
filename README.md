# 🚀 TaskFlow Pro – Task Management REST API

\<p align="center">   \<strong>A secure, feature-rich REST API for managing tasks with authentication, filtering, analytics, and cloud deployment.\</strong> \</p>

\<p align="center">   \<a href="[https://taskflow-pro-60ta.onrender.com](https://taskflow-pro-60ta.onrender.com)">🌐 Live API\</a> •   \<a href="[https://taskflow-pro-60ta.onrender.com/api-docs](https://taskflow-pro-60ta.onrender.com/api-docs)">📘 API Documentation\</a> •   \<a href="[https://github.com/kukatireshmitha986-create/TaskFlow-Pro](https://github.com/kukatireshmitha986-create/TaskFlow-Pro)">💻 GitHub Repository\</a> \</p>

---

## 📌 About the Project

**TaskFlow Pro** is a backend Task Management REST API built using Node.js, Express.js, and MongoDB.

It provides a structured and secure way for users to create, organize, update, track, and delete their tasks. The application implements JWT-based authentication, password hashing, user-specific task access, advanced filtering, search, pagination, and task analytics.

The API is documented using Swagger UI and deployed on Render.

## ✨ Key Features

- 🔐 **JWT Authentication** – Secure user registration and login.
- 🔒 **Password Security** – Password hashing using bcrypt.
- 👤 **User-Specific Access** – Users can access and manage only their own tasks.
- ➕ **Task Management** – Create, retrieve, update, and delete tasks.
- 🎯 **Task Organization** – Manage tasks by status, priority, and category.
- 🔎 **Search & Filtering** – Search tasks and filter by multiple parameters.
- ↕️ **Sorting** – Organize tasks using sorting options.
- 📄 **Pagination** – Retrieve tasks in manageable pages.
- 📊 **Task Statistics** – View task summary information.
- ⏰ **Overdue Tasks** – Retrieve overdue tasks.
- 🛡️ **Error Handling** – Structured validation and API error responses.
- 📘 **Swagger Documentation** – Explore and test API endpoints interactively.
- ☁️ **Cloud Deployment** – Hosted on Render with MongoDB Atlas.

## 🛠️ Tech Stack

| Technology   | Purpose                 |
| ------------ | ----------------------- |
| Node.js      | JavaScript runtime      |
| Express.js   | REST API framework      |
| MongoDB      | NoSQL database          |
| Mongoose     | MongoDB object modeling |
| JWT          | Authentication          |
| bcrypt       | Password hashing        |
| Swagger UI   | API documentation       |
| Postman      | API testing             |
| Render       | Cloud deployment        |
| Git & GitHub | Version control         |

## 🏗️ Project Architecture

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

## 🔗 API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Authenticate a user |

### Task Management

| Method | Endpoint             | Description              |
| ------ | -------------------- | ------------------------ |
| POST   | `/api/tasks`         | Create a task            |
| GET    | `/api/tasks`         | Retrieve tasks           |
| GET    | `/api/tasks/:id`     | Retrieve a specific task |
| PATCH  | `/api/tasks/:id`     | Update a task            |
| DELETE | `/api/tasks/:id`     | Delete a task            |
| GET    | `/api/tasks/stats`   | Get task statistics      |
| GET    | `/api/tasks/overdue` | Retrieve overdue tasks   |

### Additional API Capabilities

- Filter by status, priority, and category.
- Search tasks by title.
- Sort task results.
- Paginate task results.
- Validate incoming request data.
- Protect task routes using JWT authentication.

## 🔐 Authentication Flow

1. Register an account using the registration endpoint.
2. Log in with your credentials.
3. Receive a JWT authentication token.
4. Include the token in the Authorization header.
5. Access protected task endpoints.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## ⚙️ Installation & Setup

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

Create a `.env` file in the project root using `.env.example` as a template.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d
```

**Important:** Never commit your `.env` file or expose database credentials and JWT secrets.

### 5. Start the development server

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

## 📘 API Documentation

Interactive Swagger documentation:

[**Explore TaskFlow Pro API Documentation**](https://taskflow-pro-60ta.onrender.com/api-docs)

Use Swagger UI to explore available endpoints, inspect request parameters, and test API operations.

## 🧪 API Testing

The project includes a Postman collection covering:

- User registration and login
- Task creation and retrieval
- Task updates and deletion
- Filtering and searching
- Sorting and pagination
- Task statistics and overdue tasks
- Authentication and validation scenarios

The collection is available in the `postman/` directory.

## ☁️ Deployment

The application is deployed using:

- **Backend Hosting:** Render
- **Database:** MongoDB Atlas

🌐 **Live API:** [https://taskflow-pro-60ta.onrender.com](https://taskflow-pro-60ta.onrender.com)

📘 **Swagger Docs:** [https://taskflow-pro-60ta.onrender.com/api-docs](https://taskflow-pro-60ta.onrender.com/api-docs)

## 🎯 Learning Outcomes

Through this project, I strengthened my understanding of:

- Backend development with Node.js and Express.js.
- RESTful API architecture and CRUD operations.
- MongoDB database design and Mongoose.
- JWT authentication and authorization.
- Password hashing and application security.
- Middleware and centralized error handling.
- API testing using Postman.
- API documentation using Swagger.
- Environment configuration and cloud deployment.

## 🔮 Future Enhancements

- Task reminders and notification support.
- Dashboard analytics and visual reporting.
- Role-based access control.
- Automated API testing.
- Frontend dashboard integration.

## 👩‍💻 Developer

**K. Reshmitha**

B.Tech – Artificial Intelligence & Data Science

- GitHub: [@kukatireshmitha986-create](https://github.com/kukatireshmitha986-create)
- LinkedIn: [Connect with me](https://linkedin.com/in/kukati-reshmitha-724686335)

---

\<p align="center">
&#x20; \<strong>Built with ❤️ using Node.js, Express.js & MongoDB\</strong>
\</p>
