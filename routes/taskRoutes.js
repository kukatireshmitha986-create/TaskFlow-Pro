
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

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Require authentication for every task endpoint
router.use(protect);

// Task statistics
router.get("/stats", getTaskStats);

// Overdue tasks
router.get("/overdue", getOverdueTasks);

// Create task
router.post("/", createTask);

// Get all tasks
router.get("/", getAllTasks);

// Get task by ID
router.get("/:id", getTaskById);

// Update task
router.patch("/:id", updateTask);

// Delete task
router.delete("/:id", deleteTask);

module.exports = router;
