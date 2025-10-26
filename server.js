import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // Change if your MySQL username is different
  password: "mysql", // ← Change this to your real MySQL password
  database: "movies_db"
});

// Add a movie
app.post("/add", (req, res) => {
  const { name, length, genre, director, description } = req.body;
  const sql = "INSERT INTO movies (name, length, genre, director, description) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, length, genre, director, description], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Movie added successfully!" });
  });
});

// Get all movies
app.get("/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
