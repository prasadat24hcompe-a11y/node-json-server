
const express = require("express");

// Import our validation schema
const { userSchema } = require("./schemas");

// Import our middleware functions
const { validateBody, errorHandler } = require("./middleware");

// Create Express application
const app = express();

const PORT = 3000;

// Middleware to read incoming JSON data
app.use(express.json());

// ----------------------------------
// GET ROUTES (From Task 1)
// ----------------------------------

// Welcome route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to my Node.js JSON API Server!"
    });
});

// Hello route
app.get("/api/hello", (req, res) => {
    res.json({
        success: true,
        message: "Hello! My backend server is working."
    });
});

// Internship route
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

// Server status route
app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        status: "Running",
        message: "Server is running successfully."
    });
});

// ----------------------------------
// POST ROUTE (New in Task 2)
// ----------------------------------

// Create a user with validated information
app.post("/api/users", validateBody(userSchema), (req, res) => {
    res.status(201).json({
        success: true,
        message: "User information is valid!",
        user: req.body
    });
});

// ----------------------------------
// 404 HANDLER
// ----------------------------------

// Forward unknown routes to central error handler
app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.statusCode = 404;
    next(error);
});

// ----------------------------------
// CENTRAL ERROR HANDLER
// ----------------------------------

app.use(errorHandler);

// ----------------------------------
// START SERVER
// ----------------------------------

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
