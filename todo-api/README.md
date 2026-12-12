# To-Do List REST API

A REST API for a collaborative To-Do List built with **Node.js, Express and MongoDB (Mongoose)**.

## 1. Requirements
- [Node.js](https://nodejs.org) 18 or newer
- A MongoDB database: **local** MongoDB Community Server *or* a free **MongoDB Atlas** cloud cluster

## 2. Database setup and environment variables

### Option A: Local MongoDB
1. Install MongoDB Community Server and start it (on Windows it runs as a service).
2. Use this connection string: `mongodb://127.0.0.1:27017/todo_api` (the database is created automatically).

### Option B: MongoDB Atlas (cloud)
1. Create a free cluster at https://www.mongodb.com/atlas and add a database user (username + password).
2. Network Access -> **Add IP Address** (use "Allow access from anywhere" for testing).
3. Clusters -> **Connect** -> **Drivers** -> copy the connection string and replace `<user>`, `<password>`:
   `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/todo_api?retryWrites=true&w=majority`

### Create the `.env` file
Copy `.env.example` to `.env` and set your values:

| Variable | Meaning | Example |
|---|---|---|
| `PORT` | Port the API listens on | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/todo_api` |

`.env` is git-ignored so your password is never uploaded.

## 3. Run
```bash
npm install
npm start          # or: npm run dev (auto-restart with nodemon)
```
Expected console output:
```
MongoDB connected: todo_api
Server running on http://localhost:3000
```

## 4. Endpoints

| Method | URL | Purpose | Success | Errors |
|---|---|---|---|---|
| POST | `/api/tasks` | Create a task | 201 + task | 400 invalid / missing title |
| GET | `/api/tasks` | List tasks. Optional `?completed=true\|false` | 200 + array | 400 bad filter |
| GET | `/api/tasks/:id` | Get one task | 200 + task | 404 not found, 400 bad id |
| PUT / PATCH | `/api/tasks/:id` | Update a task (validated) | 200 + updated task | 404, 400 |
| DELETE | `/api/tasks/:id` | Delete a task | 204 No Content | 404, 400 |

Task model: `id`, `title` (required, trimmed, max 100), `description`, `isCompleted` (default `false`), `dueDate`, `createdAt`, `updatedAt`.

Unknown routes return a JSON 404. Unexpected or database errors return `500 {"error":"Internal Server Error"}`; the stack trace is only written to the server log.

## 5. Test the API
- **VS Code:** install the *REST Client* extension, open `api.http`, click **Send Request** above each request.
- **Postman:** Import `postman_collection.json`.

After the CREATE request, copy the returned `id` into the `@id` variable (`api.http`) or the `id` collection variable (Postman).

## 6. Project structure
```
server.js                      starts the server after the DB connects
src/app.js                     Express app: JSON parser, routes, error handlers
src/config/db.js               MongoDB connection
src/models/Task.js             Mongoose schema
src/controllers/taskController.js   CRUD logic
src/routes/taskRoutes.js       URL -> controller mapping
src/middleware/validateId.js   rejects malformed ids (400)
src/middleware/errorHandler.js 404 + global error handler (clean 400/500 JSON)
api.http, postman_collection.json   sample requests for all endpoints
```
