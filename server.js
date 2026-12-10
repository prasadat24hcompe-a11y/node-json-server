
// Step 1: Import Express
const express = require("express");

// Step 2: Create an Express application
const app = express();

// Step 3: Define the port number
const PORT = 3000;

// Step 4: Create the welcome route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to my Node.js JSON API Server!"
    });
});

// Step 5: Create the hello route
app.get("/api/hello", (req, res) => {
    res.json({
        success: true,
        message: "Hello! My backend server is working."
    });
});

// Step 6: Create the internship route
app.get("/api/internship", (req, res) => {
    res.json({
        success: true,
        internship: {
            technology: "Node.js",
            framework: "Express.js",
            task: "Building a JSON API Server",
            level: "Beginner"
        }
    });
});

// Step 7: Create the server status route
app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        status: "Running",
        message: "Server is running successfully."
    });
});

// Step 8: Handle unknown routes (404)
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Step 9: Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
