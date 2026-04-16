const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 Serve frontend from client folder
app.use(express.static(path.join(__dirname, "../client")));

let bestScore = 0;

// Home route
app.get("/api", (req, res) => {
  res.send("Hello from Node.js server 🚀");
});

// Save score
app.post("/score", (req, res) => {
  const { score } = req.body;

  if (score > bestScore) {
    bestScore = score;
  }

  res.json({ message: "Score saved", bestScore });
});

// Get score
app.get("/score", (req, res) => {
  res.json({ bestScore });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});