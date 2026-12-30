
const express = require("express");
const Task = require("./models/Task");

const app = express();

app.use(express.json());

// Welcome API
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Arveta Task Management API"
    });
});

// GET ALL TASKS
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();

        res.status(200).json({
            message: "Tasks retrieved successfully",
            tasks
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET TASK BY ID
app.get("/tasks/:id", async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task retrieved successfully",
            task
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        res.status(500).json({ message: error.message });
    }
});

// CREATE TASK
app.post("/tasks", async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const newTask = await Task.create({
            title: title.trim()
        });

        res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE TASK STATUS
app.put("/tasks/:id", async (req, res) => {
    try {
        const { status } = req.body;

        if (!status || !["pending", "completed"].includes(status)) {
            return res.status(400).json({
                message: "Status must be pending or completed"
            });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { status },
           { returnDocument: "after", runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        res.status(500).json({ message: error.message });
    }
});

// DELETE TASK
app.delete("/tasks/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully",
            task
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        res.status(500).json({ message: error.message });
    }
});

module.exports = app;
