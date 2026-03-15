const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) console.log("❌ DB Error:", err);
  else console.log("✅ MySQL Connected");
});

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

app.get("/movies", (req, res) => {
  const { genre, type, search } = req.query;
  let query = "SELECT * FROM movies WHERE 1=1";
  const params = [];
  if (genre)  { query += " AND genre = ?"; params.push(genre); }
  if (type)   { query += " AND type = ?";  params.push(type); }
  if (search) { query += " AND title LIKE ?"; params.push(`%${search}%`); }
  query += " ORDER BY rating DESC";
  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.get("/movies/:id", (req, res) => {
  db.query("SELECT * FROM movies WHERE id = ?", [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0]);
  });
});

app.post("/movies", (req, res) => {
  const { title, genre, rating, year, description, poster, backdrop, type } = req.body;
  db.query(
    "INSERT INTO movies (title, genre, rating, year, description, poster, backdrop, type) VALUES (?,?,?,?,?,?,?,?)",
    [title, genre, rating, year, description, poster, backdrop, type || "movie"],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id: result.insertId, message: "Movie added!" });
    }
  );
});

app.post("/auth/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  db.query(
    "INSERT INTO users (name, email, password) VALUES (?,?,?)",
    [name, email, hashed],
    (err, result) => {
      if (err) return res.status(400).json({ error: "Email already exists" });
      const token = jwt.sign({ id: result.insertId, name, email }, process.env.JWT_SECRET);
      res.json({ token, user: { id: result.insertId, name, email } });
    }
  );
});

app.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err || results.length === 0) return res.status(400).json({ error: "User not found" });
    const valid = await bcrypt.compare(password, results[0].password);
    if (!valid) return res.status(400).json({ error: "Wrong password" });
    const { password: _, ...user } = results[0];
    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, process.env.JWT_SECRET);
    res.json({ token, user });
  });
});

app.get("/watchlist", auth, (req, res) => {
  db.query(
    "SELECT m.* FROM movies m JOIN watchlist w ON m.id = w.movie_id WHERE w.user_id = ?",
    [req.user.id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

app.post("/watchlist", auth, (req, res) => {
  const { movie_id } = req.body;
  db.query(
    "INSERT IGNORE INTO watchlist (user_id, movie_id) VALUES (?,?)",
    [req.user.id, movie_id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Added to watchlist!" });
    }
  );
});

app.delete("/watchlist/:movie_id", auth, (req, res) => {
  db.query(
    "DELETE FROM watchlist WHERE user_id = ? AND movie_id = ?",
    [req.user.id, req.params.movie_id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Removed!" });
    }
  );
});

app.get("/reviews/:movie_id", (req, res) => {
  db.query(
    "SELECT r.*, u.name FROM reviews r JOIN users u ON r.user_id = u.id WHERE r.movie_id = ? ORDER BY r.created_at DESC",
    [req.params.movie_id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

app.post("/reviews", auth, (req, res) => {
  const { movie_id, rating, comment } = req.body;
  db.query(
    "INSERT INTO reviews (user_id, movie_id, rating, comment) VALUES (?,?,?,?)",
    [req.user.id, movie_id, rating, comment],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id: result.insertId, message: "Review added!" });
    }
  );
});

app.get("/recommendations/:movie_id", (req, res) => {
  db.query("SELECT genre FROM movies WHERE id = ?", [req.params.movie_id], (err, results) => {
    if (err || !results[0]) return res.status(404).json({ error: "Not found" });
    const genre = results[0].genre;
    db.query(
      "SELECT * FROM movies WHERE genre = ? AND id != ? ORDER BY rating DESC LIMIT 6",
      [genre, req.params.movie_id],
      (err2, recs) => {
        if (err2) return res.status(500).json({ error: err2 });
        res.json(recs);
      }
    );
  });
});

app.listen(process.env.PORT, () => console.log(`🚀 Server running on port ${process.env.PORT}`));