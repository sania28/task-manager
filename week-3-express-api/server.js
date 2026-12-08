const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: "Learn Node.js basics",
    description: "Understand modules and npm",
    completed: false
  },
  {
    id: 2,
    title: "Build an Express API",
    description: "Practice REST API and CRUD",
    completed: false
  }
];
let nextId = 3;

app.get("/", (req, res) => {
  res.json({
    message: "Week 3 Task Manager API is running",
    endpoints: [
      "GET /api/tasks",
      "GET /api/tasks/:id",
      "POST /api/tasks",
      "PUT /api/tasks/:id",
      "DELETE /api/tasks/:id"
    ]
  });
});

// Read all tasks
app.get("/api/tasks", (req, res) => {
  res.json({ success: true, count: tasks.length, data: tasks });
});

// Read one task
app.get("/api/tasks/:id", (req, res) => {
  const task = tasks.find((item) => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  res.json({ success: true, data: task });
});

// Create a task
app.post("/api/tasks", (req, res) => {
  const { title, description = "" } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "A non-empty title is required"
    });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : "",
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json({ success: true, data: newTask });
});

// Update a task
app.put("/api/tasks/:id", (req, res) => {
  const task = tasks.find((item) => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  const { title, description, completed } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title must be a non-empty string"
      });
    }
    task.title = title.trim();
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      return res.status(400).json({
        success: false,
        message: "Description must be a string"
      });
    }
    task.description = description.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Completed must be true or false"
      });
    }
    task.completed = completed;
  }

  res.json({ success: true, data: task });
});

// Delete a task
app.delete("/api/tasks/:id", (req, res) => {
  const taskIndex = tasks.findIndex(
    (item) => item.id === Number(req.params.id)
  );

  if (taskIndex === -1) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  const [deletedTask] = tasks.splice(taskIndex, 1);
  res.json({
    success: true,
    message: "Task deleted successfully",
    data: deletedTask
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Handle invalid JSON and unexpected errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ success: false, message: "Invalid JSON body" });
  }

  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Task Manager API running at http://localhost:${PORT}`);
});
