# Daily Routine Todo App

A full-stack todo app with JWT authentication and role-based access (user/admin), built with Node.js, Express, MongoDB, and vanilla HTML/CSS/JS.

## Features
- User registration/login with JWT authentication
- Role-based access control: User (manage own todos) vs Admin (view all users/todos)
- Full CRUD operations on todos (title, category, time of day, priority)
- Password hashing with bcrypt
- Daily reset feature for recurring routine tasks

## Tech Stack
- Backend: Node.js, Express 5
- Database: MongoDB with Mongoose
- Auth: JWT, bcrypt
- Frontend: HTML, CSS, JavaScript

## Setup Instructions

1. Clone the repo
   \`\`\`
   git clone https://github.com/YOUR_USERNAME/daily-todo-app.git
   cd daily-todo-app
   \`\`\`

2. Install dependencies
   \`\`\`
   npm install
   \`\`\`

3. Create a \`.env\` file in the root folder with:
   \`\`\`
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   JWT_EXPIRES_IN=3650d
   \`\`\`

4. Run the app
   \`\`\`
   npm run dev
   \`\`\`

5. Open http://localhost:3000/register.html

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get logged-in user profile |
| GET | /api/todos | Get all todos (own) |
| GET | /api/todos/:id | Get single todo |
| POST | /api/todos | Create todo |
| PUT | /api/todos/:id | Full update todo |
| PATCH | /api/todos/:id | Partial update todo |
| DELETE | /api/todos/:id | Delete todo |
| POST | /api/todos/reset | Reset all todos to incomplete |
| GET | /api/admin/users | (Admin) Get all users |
| GET | /api/admin/todos | (Admin) Get all todos |