// server.js
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// GET all todos
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos ORDER BY created_at DESC", (err, rows) => {
    if (err) {
      console.error("Database query error (GET /todos):", err.message);
      return res.status(500).json({ error: "Database error: " + err.message });
    }
    res.json(rows);
  });
});

// POST create todo
app.post("/todos", (req, res) => {
  const { title } = req.body;
  if (!title?.trim()) return res.status(400).json({ error: "Title required" });

  db.query("INSERT INTO todos (title) VALUES (?)", [title], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, title, completed: false });
  });
});

// PUT toggle complete
app.put("/todos/:id", (req, res) => {
  const { completed } = req.body;
  db.query(
    "UPDATE todos SET completed = ? WHERE id = ?",
    [completed, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Updated" });
    },
  );
});

// DELETE todo
app.delete("/todos/:id", (req, res) => {
  db.query("DELETE FROM todos WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Deleted" });
  });
});

app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
