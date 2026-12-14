
const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.3",

    info: {
      title: "TaskFlow Pro API",
      version: "2.0.0",
      description:
        "A secure Task Management REST API built with Node.js, Express, MongoDB, Mongoose, JWT Authentication and bcrypt password hashing."
    },

    servers: [
      {
        url: "http://localhost:5000",
        description: "Local Development Server"
      },
      {
        url: "https://taskflow-pro-60ta.onrender.com",
        description: "Production Server"
      }
    ],

    tags: [
      {
        name: "Authentication",
        description: "User registration and login"
      },
      {
        name: "Tasks",
        description: "Protected task management operations"
      }
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token obtained after login."
        }
      },

      schemas: {
        RegisterInput: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: {
              type: "string",
              example: "Test User"
            },
            email: {
              type: "string",
              format: "email",
              example: "user@example.com"
            },
            password: {
              type: "string",
              minLength: 8,
              example: "StrongPass@2026"
            }
          }
        },

        LoginInput: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "user@example.com"
            },
            password: {
              type: "string",
              example: "StrongPass@2026"
            }
          }
        },

        User: {
          type: "object",
          properties: {
            id: {
              type: "string",
              example: "64f123456789abcdef123456"
            },
            name: {
              type: "string",
              example: "Test User"
            },
            email: {
              type: "string",
              example: "user@example.com"
            }
          }
        },

        AuthResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true
            },
            message: {
              type: "string",
              example: "Login successful"
            },
            token: {
              type: "string",
              description: "JWT authentication token"
            },
            user: {
              $ref: "#/components/schemas/User"
            }
          }
        },

        Task: {
          type: "object",
          properties: {
            _id: {
              type: "string"
            },
            user: {
              type: "string",
              description: "ID of the task owner"
            },
            title: {
              type: "string",
              example: "Complete API Documentation"
            },
            description: {
              type: "string",
              example: "Prepare project documentation"
            },
            status: {
              type: "string",
              enum: ["Pending", "In Progress", "Completed"],
              example: "Pending"
            },
            priority: {
              type: "string",
              enum: ["Low", "Medium", "High"],
              example: "High"
            },
            category: {
              type: "string",
              enum: ["Personal", "Work", "Study", "Project", "Other"],
              example: "Project"
            },
            dueDate: {
              type: "string",
              format: "date-time",
              nullable: true
            },
            createdAt: {
              type: "string",
              format: "date-time"
            },
            updatedAt: {
              type: "string",
              format: "date-time"
            }
          }
        },

        TaskInput: {
          type: "object",
          required: ["title"],
          properties: {
            title: {
              type: "string",
              minLength: 3,
              maxLength: 100,
              example: "Complete API Documentation"
            },
            description: {
              type: "string",
              example: "Prepare project documentation"
            },
            status: {
              type: "string",
              enum: ["Pending", "In Progress", "Completed"],
              example: "Pending"
            },
            priority: {
              type: "string",
              enum: ["Low", "Medium", "High"],
              example: "High"
            },
            category: {
              type: "string",
              enum: ["Personal", "Work", "Study", "Project", "Other"],
              example: "Project"
            },
            dueDate: {
              type: "string",
              format: "date-time",
              nullable: true
            }
          }
        },

        Error: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false
            },
            message: {
              type: "string",
              example: "Invalid request"
            }
          }
        }
      }
    },

    paths: {
      "/api/auth/register": {
        post: {
          tags: ["Authentication"],
          summary: "Register a new user",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/RegisterInput"
                }
              }
            }
          },
          responses: {
            201: {
              description: "User registered successfully",
              content: {
                "application/json": {
                  schema: {
                    $ref: "#/components/schemas/AuthResponse"
                  }
                }
              }
            },
            400: {
              description: "Invalid registration details"
            },
            409: {
              description: "Email already registered"
            }
          }
        }
      },

      "/api/auth/login": {
        post: {
          tags: ["Authentication"],
          summary: "Login an existing user",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/LoginInput"
                }
              }
            }
          },
          responses: {
            200: {
              description: "Login successful",
              content: {
                "application/json": {
                  schema: {
                    $ref: "#/components/schemas/AuthResponse"
                  }
                }
              }
            },
            400: {
              description: "Missing or invalid login details"
            },
            401: {
              description: "Invalid email or password"
            }
          }
        }
      },

      "/api/tasks": {
        get: {
          tags: ["Tasks"],
          summary: "Get all tasks belonging to the logged-in user",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: "status",
              in: "query",
              schema: {
                type: "string",
                enum: ["Pending", "In Progress", "Completed"]
              }
            },
            {
              name: "priority",
              in: "query",
              schema: {
                type: "string",
                enum: ["Low", "Medium", "High"]
              }
            },
            {
              name: "category",
              in: "query",
              schema: {
                type: "string",
                enum: ["Personal", "Work", "Study", "Project", "Other"]
              }
            },
            {
              name: "search",
              in: "query",
              schema: {
                type: "string"
              }
            },
            {
              name: "sort",
              in: "query",
              schema: {
                type: "string",
                enum: ["latest", "oldest", "dueDate", "latestDueDate"]
              }
            },
            {
              name: "page",
              in: "query",
              schema: {
                type: "integer",
                minimum: 1
              }
            },
            {
              name: "limit",
              in: "query",
              schema: {
                type: "integer",
                minimum: 1,
                maximum: 100
              }
            }
          ],
          responses: {
            200: {
              description: "Tasks retrieved successfully"
            },
            401: {
              description: "Authentication required"
            }
          }
        },

        post: {
          tags: ["Tasks"],
          summary: "Create a task for the logged-in user",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/TaskInput"
                }
              }
            }
          },
          responses: {
            201: {
              description: "Task created successfully"
            },
            400: {
              description: "Invalid task data"
            },
            401: {
              description: "Authentication required"
            }
          }
        }
      },

      "/api/tasks/stats": {
        get: {
          tags: ["Tasks"],
          summary: "Get task statistics for the logged-in user",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "Task statistics retrieved"
            },
            401: {
              description: "Authentication required"
            }
          }
        }
      },

      "/api/tasks/overdue": {
        get: {
          tags: ["Tasks"],
          summary: "Get overdue tasks for the logged-in user",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "Overdue tasks retrieved"
            },
            401: {
              description: "Authentication required"
            }
          }
        }
      },

      "/api/tasks/{id}": {
        get: {
          tags: ["Tasks"],
          summary: "Get a task by ID",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "string"
              }
            }
          ],
          responses: {
            200: {
              description: "Task retrieved successfully"
            },
            401: {
              description: "Authentication required"
            },
            404: {
              description: "Task not found"
            }
          }
        },

        patch: {
          tags: ["Tasks"],
          summary: "Update a task",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "string"
              }
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/TaskInput"
                }
              }
            }
          },
          responses: {
            200: {
              description: "Task updated successfully"
            },
            401: {
              description: "Authentication required"
            },
            404: {
              description: "Task not found"
            }
          }
        },

        delete: {
          tags: ["Tasks"],
          summary: "Delete a task",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: {
                type: "string"
              }
            }
          ],
          responses: {
            200: {
              description: "Task deleted successfully"
            },
            401: {
              description: "Authentication required"
            },
            404: {
              description: "Task not found"
            }
          }
        }
      }
    }
  },

  apis: []
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
