const express = require("express");
const app = express();

// Middleware
app.use(express.json());

// Import Routes
const authRoutes = require("./routes/authRoutes");

// Use Routes
app.use("/api/auth", authRoutes);

// Default Route
app.get("/", (req, res) => {
    res.send("Backend is running 🚀");
});

// Server Start
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});