const request = require("supertest");
const mongoose = require("mongoose");
const os = require("os");
const app = require("../app");
const Task = require("../models/Task");

// Use a separate database for testing
const TEST_DB_URI = "mongodb://127.0.0.1:27017/arveta_task_manager_test";

beforeAll(async () => {
  await mongoose.connect(TEST_DB_URI, {
    serverSelectionTimeoutMS: 10000,
    runtimeAdapters: {
      os: os,
    },
  });
}, 15000);

afterEach(async () => {
  if (mongoose.connection.readyState === 1) {
    await Task.deleteMany({});
  }
}, 15000);

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Task Management API", () => {
  // Test welcome route
  test("GET / should return welcome message", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Welcome to Arveta Task Management API");
  });

  // Test create task
  test("POST /tasks should create a task", async () => {
    const response = await request(app).post("/tasks").send({
      title: "Learn automated testing",
    });

    expect(response.status).toBe(201);
    expect(response.body.task.title).toBe("Learn automated testing");
    expect(response.body.task.status).toBe("pending");
  });

  // Test missing title
  test("POST /tasks should reject an empty title", async () => {
    const response = await request(app).post("/tasks").send({
      title: "",
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Task title is required");
  });

  // Test get all tasks
  test("GET /tasks should return all tasks", async () => {
    await Task.create({
      title: "Test task",
    });

    const response = await request(app).get("/tasks");

    expect(response.status).toBe(200);
    expect(response.body.tasks).toHaveLength(1);
  });

  // Test get task by ID
  test("GET /tasks/:id should return one task", async () => {
    const task = await Task.create({
      title: "Find this task",
    });

    const response = await request(app).get(`/tasks/${task._id}`);

    expect(response.status).toBe(200);
    expect(response.body.task.title).toBe("Find this task");
  });

  // Test update task
  test("PUT /tasks/:id should update task status", async () => {
    const task = await Task.create({
      title: "Update this task",
    });

    const response = await request(app).put(`/tasks/${task._id}`).send({
      status: "completed",
    });

    expect(response.status).toBe(200);
    expect(response.body.task.status).toBe("completed");
  });

  // Test invalid status
  test("PUT /tasks/:id should reject invalid status", async () => {
    const task = await Task.create({
      title: "Test invalid status",
    });

    const response = await request(app).put(`/tasks/${task._id}`).send({
      status: "in-progress",
    });

    expect(response.status).toBe(400);
  });

  // Test delete task
  test("DELETE /tasks/:id should delete a task", async () => {
    const task = await Task.create({
      title: "Delete this task",
    });

    const response = await request(app).delete(`/tasks/${task._id}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Task deleted successfully");

    const deletedTask = await Task.findById(task._id);
    expect(deletedTask).toBeNull();
  });
});
