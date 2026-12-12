
const validateBody = (schema) => {
    return (req, res, next) => {

        // Validate incoming request body
        const result = schema.safeParse(req.body);

        if (!result.success) {

            const error = new Error("Validation failed");

            error.statusCode = 400;

            error.details = result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }));

            return next(error);
        }

        // Use validated data
        req.body = result.data;

        next();
    };
};


// ----------------------------------
// CENTRAL ERROR HANDLER
// ----------------------------------

const errorHandler = (err, req, res, next) => {

    // If response has already started, delegate the error
    if (res.headersSent) {
        return next(err);
    }

    // Handle invalid JSON
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body"
        });
    }

    // Handle duplicate email or other database constraints
    if (
        err.code === "SQLITE_CONSTRAINT" ||
        err.code === "SQLITE_CONSTRAINT_UNIQUE" ||
        err.code === "SQLITE_CONSTRAINT_PRIMARYKEY"
    ) {
        return res.status(409).json({
            success: false,
            message: "Database conflict. The email may already exist."
        });
    }

    // Determine HTTP status
    const statusCode = err.statusCode || err.status || 500;

    // Handle unexpected server errors
    if (statusCode >= 500 || statusCode < 400 || statusCode > 499) {

        console.error("Server error:", err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }

    // Handle client errors
    return res.status(statusCode).json({
        success: false,
        message: err.message || "Request failed",
        ...(err.details && { errors: err.details })
    });
};


// Export middleware
module.exports = {
    validateBody,
    errorHandler
};
