
const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

// Test backend
app.get("/", (req, res) => {
  res.send("GitHub Profile Viewer Backend is running!");
});

// Get GitHub user profile
app.get("/api/users/:username", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.github.com/users/${encodeURIComponent(req.params.username)}`
    );

    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: error.response?.data?.message || "Unable to fetch profile",
    });
  }
});

// Get GitHub user repositories
app.get("/api/users/:username/repos", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.github.com/users/${encodeURIComponent(req.params.username)}/repos`,
      {
        params: {
          sort: "created",
          per_page: 100,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: error.response?.data?.message || "Unable to fetch repositories",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
