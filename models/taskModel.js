
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      minlength: [3, "Title must contain at least 3 characters"],
      maxlength: [100, "Title cannot exceed 100 characters"]
    },

    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
      default: ""
    },

    status: {
      type: String,
      enum: {
        values: ["Pending", "In Progress", "Completed"],
        message: "Status must be Pending, In Progress, or Completed"
      },
      default: "Pending"
    },

    priority: {
      type: String,
      enum: {
        values: ["Low", "Medium", "High"],
        message: "Priority must be Low, Medium, or High"
      },
      default: "Medium"
    },

    dueDate: {
      type: Date,
      default: null
    },

    category: {
      type: String,
      enum: ["Personal", "Work", "Study", "Project", "Other"],
      default: "Other"
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

// Indexes for faster searching and filtering
taskSchema.index({ status: 1 });
taskSchema.index({ priority: 1 });
taskSchema.index({ title: "text" });
taskSchema.index({ dueDate: 1 });
taskSchema.index({ createdAt: -1 });

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
