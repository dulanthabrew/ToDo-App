# 📝 ToDo-App

A simple, beautiful, and fully functional full-stack Todo application built with React, Node.js, and MySQL.

---

## 🚀 Features

- **Add Todos**: Create new tasks effortlessly.
- **Toggle Status**: Mark tasks as completed or active with a single click.
- **Delete Tasks**: Remove tasks you no longer need.
- **Filters**: Quickly switch between "All", "Active", and "Done" views.
- **Smart Backend**: Automatically initializes the database and tables on startup.

---

## 🛠️ Tech Stack

- **Frontend**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Backend**: [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/)
- **Database**: [MySQL](https://www.mysql.com/)

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/) running on `localhost:3306`

### 1. Database Setup

Ensure your MySQL server is running. By default, the app expects a user named `root` with **no password**.

The backend will automatically create the `todo_app` database and the `todos` table for you when it starts.

### 2. Backend Installation & Run

```bash
cd backend
npm install
npm run dev
```

The API will be available at `http://localhost:3001`.

### 3. Frontend Installation & Run

```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## 📁 Project Structure

```text
ToDo-App/
├── backend/            # Express server & MySQL logic
│   ├── server.js       # Main API entry point
│   ├── db.js           # Database connection & initialization
│   └── package.json    # Backend dependencies
├── frontend/           # React application
│   ├── src/            # Source code
│   │   ├── api.js      # API helper functions
│   │   ├── App.jsx     # Main UI component
│   │   └── components/ # Reusable UI components
│   └── package.json    # Frontend dependencies
└── README.md           # You are here!
```

---

## 🛡️ Error Handling

The application includes basic error handling for database connection failures and API issues, ensuring a smooth user experience even when things go wrong.

---

## 📄 License

MIT
