
const express = require("express");
const cors = require("cors");

const app = express();

// Import database connection
require("./db");

// Import routes
const grievanceRoutes = require("./routes/grievanceRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Student Grievance Management System Backend Running");
});

// Grievance API
app.use("/api/grievances", grievanceRoutes);

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
