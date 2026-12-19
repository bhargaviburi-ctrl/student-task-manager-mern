# Student Task Manager

A full-stack task planning application for students. Users can create, view, edit, search, filter, complete and delete study tasks. Tasks are stored in MongoDB.

## Features

- Create tasks with a title, description, priority and optional due date.
- View all tasks and filter by Pending or Completed.
- Search tasks by title.
- Edit task details and change task status.
- Delete tasks after confirmation.
- Dashboard counts for total, pending and completed tasks.
- Client-side and server-side validation with readable error messages.
- Responsive React interface.

## Technology stack

- React 18 and Vite
- Node.js and Express
- MongoDB and Mongoose
- JavaScript, CSS, HTML
- Code0 VS Code extension (used during the development assessment; document your actual use below)

## Project structure

```text
student-task-manager/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/taskController.js
│   │   ├── models/Task.js
│   │   ├── routes/taskRoutes.js
│   │   └── app.js
│   ├── test/validation.test.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/tasks.js
│   │   ├── components/TaskCard.jsx
│   │   ├── components/TaskForm.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   └── package.json
└── README.md
```

## Requirements

Install these before running the project:

1. Node.js (LTS version) and npm.
2. MongoDB Community Server running locally, or a MongoDB Atlas database.
3. Visual Studio Code.

## Installation and setup

Open two terminals in VS Code.

### 1. Configure MongoDB

Start your local MongoDB service. The default connection used below is:

`mongodb://127.0.0.1:27017/student_task_manager`

For MongoDB Atlas, create a database and replace the URI with your Atlas connection string. Keep credentials private; never commit `.env` files.

### 2. Start the backend

```bash
cd backend
npm install
```

Copy `.env.example` to a new file named `.env`, then set `MONGODB_URI` if needed.

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

Check `http://localhost:5000/api/health` in a browser. A successful response confirms that the API is running.

### 3. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` if you need to change the API URL.

```bash
npm run dev
```

Open `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks?status=Pending` | Filter by status |
| GET | `/api/tasks?search=java` | Search by title |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

Example POST body:

```json
{
  "title": "Complete Java assignment",
  "description": "Finish questions 1 to 5",
  "priority": "High",
  "dueDate": "2026-12-25"
}
```

## Testing

Backend validation unit tests:

```bash
cd backend
npm test
```

Frontend production build check:

```bash
cd frontend
npm run build
```

Manual workflow checklist:

- [ ] Add a task with a valid title.
- [ ] Try submitting a blank or one-character title; verify validation.
- [ ] Edit the task title and priority.
- [ ] Mark a task Completed, then return it to Pending.
- [ ] Search for a task by part of its title.
- [ ] Filter Pending and Completed tasks.
- [ ] Delete a task and verify it disappears.
- [ ] Stop the backend and verify the frontend shows a connection error.
- [ ] Restart the backend and verify tasks load from MongoDB.

## Application architecture

The React frontend calls REST endpoints through `src/api/tasks.js`. Express routes pass requests to controller functions. Controllers validate input and use the Mongoose Task model to read and write MongoDB documents. JSON responses are returned to React, which updates the dashboard.

## Screenshots / demonstration

After running the app, capture screenshots of:
1. The dashboard with sample tasks.
2. The add/edit task form.
3. Completed and filtered tasks.

Add screenshots to a folder such as `screenshots/` and embed them here, for example:

`![Dashboard](screenshots/dashboard.png)`
![CodeZero Review](screenshots/codezero-review.jpg)

A short screen recording can also be linked here after you create and upload it.

## AI development experience — Code0

The assessment asks candidates to use the Code0 VS Code extension. Install it from:
https://marketplace.visualstudio.com/items?itemName=frigga.code0

**Important:** Complete this section using your real Code0 sessions. Do not claim activities you did not perform. Save the prompts, suggestions or screenshots that show your actual work.

Record 3–5 activities in this format:

| Activity | What I asked Code0 to help with | What I independently checked | Final outcome |
|---|---|---|---|
| 1. React component review | Review frontend/src/components | Inspected TaskCard.jsx and TaskForm.jsx for null handling, date formatting, and duplicate submissions | Found missing priority fallback, UTC date-shift issue, and double-submit risk. |
| 2. Refactoring & bug fixes | Fix these 3 issues in TaskCard.jsx and TaskForm.jsx | Reviewed git diffs in both files and verified cd frontend; npm run build succeeded | Applied null-safe priority fallback, local calendar date parsing, and submit button disabling; production build passed. |
| 3. Full-stack API flow trace | Explain how TaskForm.jsx sends data to the backend Express API and MongoDB model | Inspected backend/src/app.js, taskController.js, and Task.js | Mapped the complete request lifecycle from TaskForm to MongoDB persistence. |


## Known limitations

- This assessment version does not include user accounts or authentication.
- Tasks are stored in one shared collection; it is intended as a single-user/student demonstration, not a multi-user production service.
- Automated tests cover the basic title-validation helper. Complete the manual API and UI workflow checklist before submission.
- Configure production hosting, secure environment variables and database access rules before deploying publicly.

## Author

Bhargavi Burri

Built as a MERN stack practical assessment project.
