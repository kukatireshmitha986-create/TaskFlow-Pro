
const express = require("express");

const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
  getOverdueTasks
} = require("../controllers/taskController");

const router = express.Router();

// Task statistics
router.get("/stats", getTaskStats);

// Overdue tasks
router.get("/overdue", getOverdueTasks);

// Create a task
router.post("/", createTask);

// Get all tasks (supports filters, search and sorting)
router.get("/", getAllTasks);

// Get a task by ID
router.get("/:id", getTaskById);

// Update a task
router.patch("/:id", updateTask);

// Delete a task
router.delete("/:id", deleteTask);

module.exports = router;
