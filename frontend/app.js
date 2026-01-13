const express = require("express");
const path = require("path");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

// The URL points to the 'backend-service' name we will define in YAML
const BACKEND_URL = process.env.BACKEND_SERVICE_URL || "http://backend-service:8000/people";

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/get-data", async (req, res) => {
  try {
    const response = await axios.get(BACKEND_URL);
    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Backend server not reachable" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Frontend running on port ${PORT}`);
});
