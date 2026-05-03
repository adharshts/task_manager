const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// 🔹 Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Adharsh@2006",
  database: "taskdb"
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

// 🔹 Test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// 🔹 GET tasks (with optional filter)
app.get("/tasks", (req, res) => {
  const status = req.query.status;

  let query = "SELECT * FROM tasks";
  let values = [];

  if (status) {
    query += " WHERE status = ?";
    values.push(status);
  }

  query += " ORDER BY id DESC";

  db.query(query, values, (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});

// 🔹 ADD task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title required" });
  }

  db.query(
    "INSERT INTO tasks (title, status) VALUES (?, 'pending')",
    [title],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }

      res.json({
        id: result.insertId,
        title,
        status: "pending"
      });
    }
  );
});

// 🔹 COMPLETE task
app.put("/tasks/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "UPDATE tasks SET status = 'completed' WHERE id = ?",
    [id],
    
    (err) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json({ message: "Task updated" });
    }
  );
});

// 🔹 DELETE task
app.delete("/tasks/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM tasks WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json({ message: "Deleted" });
    }
  );
});

// 🔹 Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});