const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

router.use(authenticateToken);

// List only the signed-in user's tasks.
router.get("/", async (req, res) => {
  try {
    const filter = { ownerId: req.userId };
    if (req.query.status && req.query.status !== "ALL") {
      if (!["TODO", "IN_PROGRESS", "DONE"].includes(req.query.status)) {
        return res.status(400).json({ message: "Invalid task status." });
      }
      filter.status = req.query.status;
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch {
    return res.status(500).json({ message: "Unable to fetch tasks." });
  }
});

// Fetch one task only when it belongs to the signed-in user.
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID." });
    }
    const task = await Task.findOne({ _id: req.params.id, ownerId: req.userId });
    if (!task) return res.status(404).json({ message: "Task not found." });
    return res.json(task);
  } catch {
    return res.status(500).json({ message: "Unable to fetch task." });
  }
});

// Create a task for the signed-in user.
router.post("/", async (req, res) => {
  try {
    const { title, description = "", status = "TODO", priority = "MEDIUM", dueDate = null } = req.body;
    if (!title || !String(title).trim()) {
      return res.status(400).json({ message: "Task title is required." });
    }
    const task = await Task.create({
      title: String(title).trim(),
      description,
      status,
      priority,
      dueDate: dueDate || null,
      ownerId: req.userId
    });
    return res.status(201).json(task);
  } catch (error) {
    return res.status(400).json({ message: error.message || "Unable to create task." });
  }
});

// Update only a task owned by the signed-in user.
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID." });
    }
    const allowed = ["title", "description", "status", "priority", "dueDate"];
    const updates = {};
    for (const key of allowed) {
      if (Object.prototype.hasOwnProperty.call(req.body, key)) {
        updates[key] = req.body[key];
      }
    }
    if (updates.title !== undefined && !String(updates.title).trim()) {
      return res.status(400).json({ message: "Task title is required." });
    }
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.userId },
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found." });
    return res.json(task);
  } catch (error) {
    return res.status(400).json({ message: error.message || "Unable to update task." });
  }
});

// Delete only a task owned by the signed-in user.
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID." });
    }
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      ownerId: req.userId
    });
    if (!task) return res.status(404).json({ message: "Task not found." });
    return res.json({ success: true, message: "Task deleted successfully.", taskId: task.id });
  } catch {
    return res.status(500).json({ message: "Unable to delete task." });
  }
});

module.exports = router;
