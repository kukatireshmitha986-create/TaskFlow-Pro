
const swaggerSpec = {
  openapi: "3.0.0",

  info: {
    title: "TaskFlow Pro API",
    version: "1.0.0",
    description:
      "A professional Task Management REST API built with Node.js, Express.js, MongoDB and Mongoose. Supports CRUD operations, filtering, searching, sorting, pagination, overdue tasks and task statistics."
  },

  servers: [
    {
      url: "http://localhost:5000",
      description: "Local Development Server"
    }
  ],

  tags: [
    {
      name: "Tasks",
      description: "Task management operations"
    }
  ],

  components: {
    schemas: {
      Task: {
        type: "object",
        properties: {
          _id: {
            type: "string",
            example: "64f1a2b3c4d5e6f789012345"
          },
          title: {
            type: "string",
            example: "Complete Data Analytics Project"
          },
          description: {
            type: "string",
            example: "Finish the dashboard and project report"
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
            example: "Study"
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
            example: "Document all REST API endpoints"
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

      TaskUpdate: {
        type: "object",
        properties: {
          title: {
            type: "string",
            example: "Updated Task Title"
          },
          description: {
            type: "string",
            example: "Updated task description"
          },
          status: {
            type: "string",
            enum: ["Pending", "In Progress", "Completed"]
          },
          priority: {
            type: "string",
            enum: ["Low", "Medium", "High"]
          },
          category: {
            type: "string",
            enum: ["Personal", "Work", "Study", "Project", "Other"]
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
            example: "Task not found"
          }
        }
      }
    }
  },

  paths: {
    "/": {
      get: {
        summary: "Welcome to TaskFlow Pro",
        description: "Check whether the API server is running.",
        responses: {
          200: {
            description: "API server is running"
          }
        }
      }
    },

    "/api/tasks": {
      post: {
        tags: ["Tasks"],
        summary: "Create a new task",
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
          }
        }
      },

      get: {
        tags: ["Tasks"],
        summary: "Get all tasks",
        description:
          "Retrieve tasks with optional filtering, searching, sorting and pagination.",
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
            description: "Search tasks by title",
            schema: {
              type: "string"
            }
          },
          {
            name: "sort",
            in: "query",
            description: "Sorting option supported by the API",
            schema: {
              type: "string",
              example: "-createdAt"
            }
          },
          {
            name: "page",
            in: "query",
            schema: {
              type: "integer",
              example: 1
            }
          },
          {
            name: "limit",
            in: "query",
            schema: {
              type: "integer",
              example: 10
            }
          }
        ],
        responses: {
          200: {
            description: "Tasks retrieved successfully"
          },
          400: {
            description: "Invalid query parameters"
          }
        }
      }
    },

    "/api/tasks/stats": {
      get: {
        tags: ["Tasks"],
        summary: "Get task statistics",
        description:
          "Retrieve total, pending, in-progress and completed task counts.",
        responses: {
          200: {
            description: "Task statistics retrieved successfully"
          }
        }
      }
    },

    "/api/tasks/overdue": {
      get: {
        tags: ["Tasks"],
        summary: "Get overdue tasks",
        description:
          "Retrieve tasks whose due dates have passed and which are not completed.",
        responses: {
          200: {
            description: "Overdue tasks retrieved successfully"
          }
        }
      }
    },

    "/api/tasks/{id}": {
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          description: "MongoDB task ID",
          schema: {
            type: "string",
            example: "64f1a2b3c4d5e6f789012345"
          }
        }
      ],

      get: {
        tags: ["Tasks"],
        summary: "Get a task by ID",
        responses: {
          200: {
            description: "Task retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Task"
                }
              }
            }
          },
          400: {
            description: "Invalid task ID"
          },
          404: {
            description: "Task not found"
          }
        }
      },

      patch: {
        tags: ["Tasks"],
        summary: "Update a task",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/TaskUpdate"
              }
            }
          }
        },
        responses: {
          200: {
            description: "Task updated successfully"
          },
          400: {
            description: "Invalid update data"
          },
          404: {
            description: "Task not found"
          }
        }
      },

      delete: {
        tags: ["Tasks"],
        summary: "Delete a task",
        responses: {
          200: {
            description: "Task deleted successfully"
          },
          400: {
            description: "Invalid task ID"
          },
          404: {
            description: "Task not found"
          }
        }
      }
    }
  }
};

module.exports = swaggerSpec;
