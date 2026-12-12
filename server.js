
const express = require("express");

// Import validation schema
const { userSchema } = require("./schemas");

// Import middleware
const { validateBody, errorHandler } = require("./middleware");

// Import SQLite database connection
const db = require("./db");

// Create Express application
const app = express();

const PORT = 3000;

// Read incoming JSON
app.use(express.json());

// ----------------------------------
// GET ROUTES (Task 1)
// ----------------------------------

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to my Node.js JSON API Server!"
    });
});

app.get("/api/hello", (req, res) => {
    res.json({
        success: true,
        message: "Hello! My backend server is working."
    });
});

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

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        status: "Running",
        message: "Server is running successfully."
    });
});

// ----------------------------------
// GET ALL USERS (Task 3)
// ----------------------------------

app.get("/api/users", async (req, res, next) => {
    try {
        const users = await db("users")
            .select("id", "name", "email", "age")
            .orderBy("id", "asc");

        res.json({
            success: true,
            count: users.length,
            users: users
        });

    } catch (error) {
        next(error);
    }
});

// ----------------------------------
// GET USER BY ID (Task 3)
// ----------------------------------

app.get("/api/users/:id", async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            const error = new Error("Please provide a valid user ID.");
            error.statusCode = 400;
            throw error;
        }

        const user = await db("users")
            .where({ id: id })
            .first();

        if (!user) {
            const error = new Error("User not found.");
            error.statusCode = 404;
            throw error;
        }

        res.json({
            success: true,
            user: user
        });

    } catch (error) {
        next(error);
    }
});

// ----------------------------------
// CREATE USER (Tasks 2 and 3)
// ----------------------------------

app.post(
    "/api/users",
    validateBody(userSchema),
    async (req, res, next) => {
        try {
            // Insert validated user into SQLite
            await db("users").insert({
                name: req.body.name,
                email: req.body.email,
                age: req.body.age
            });

            // Retrieve the newly created user
            const user = await db("users")
                .where({ email: req.body.email })
                .first();

            res.status(201).json({
                success: true,
                message: "User created successfully!",
                user: user
            });

        } catch (error) {
            next(error);
        }
    }
);

// ----------------------------------
// 404 HANDLER
// ----------------------------------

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
