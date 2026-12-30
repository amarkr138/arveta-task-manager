# Arveta Task Management API

A RESTful Task Management API built using **Node.js, Express.js, and MongoDB**. It allows users to create, retrieve, update, and delete tasks.

## Features

- Create a new task.
- Retrieve all tasks.
- Retrieve a task by ID.
- Update task status.
- Delete a task.
- Validate task titles and statuses.
- Store tasks in MongoDB.
- Automated API testing using Jest and Supertest.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Jest
- Supertest

## Project Structure

```text
arveta-task-manager/
├── config/
│   └── db.js
├── models/
│   └── Task.js
├── tests/
│   └── task.test.js
├── app.js
├── server.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd arveta-task-manager
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure MongoDB

Make sure MongoDB is installed and running locally.

Configure your MongoDB connection in `config/db.js` or through the environment variable used by your application.

Example `.env` configuration:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/arveta_task_manager
```

### 4. Start the application

For normal execution:

```bash
npm start
```

For development:

```bash
npm run dev
```

The API runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| PUT | `/tasks/:id` | Update task status |
| DELETE | `/tasks/:id` | Delete a task |

## API Usage

### Create a Task

**POST** `/tasks`

Request body:

```json
{
  "title": "Complete Arveta assignment"
}
```

Default status: `pending`

### Update Task Status

**PUT** `/tasks/:id`

Request body:

```json
{
  "status": "completed"
}
```

Allowed statuses:

- `pending`
- `completed`

### Get All Tasks

**GET** `/tasks`

Returns a list of all saved tasks.

### Get Task by ID

**GET** `/tasks/:id`

Returns the task matching the provided MongoDB ID.

### Delete a Task

**DELETE** `/tasks/:id`

Deletes the task matching the provided MongoDB ID.

## Running Automated Tests

Run the test suite using:

```bash
npm test
```

The automated tests use Jest and Supertest and connect to a separate test database:

`arveta_task_manager_test`

## Data Model

Each task contains:

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique task identifier |
| `title` | String | Required task title |
| `status` | String | `pending` or `completed` |
| `createdAt` | Date | Creation timestamp |
| `updatedAt` | Date | Last update timestamp |

## Author

Developed as part of the Arveta Task Management API assignment.
