
const validateBody = (schema) => {
    return (req, res, next) => {

        // Validate the incoming request body
        const result = schema.safeParse(req.body);

        if (!result.success) {

            const error = new Error("Validation failed");

            error.statusCode = 400;

            // Extract clear validation messages
            error.details = result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }));

            return next(error);
        }

        // Continue with validated data
        req.body = result.data;

        next();
    };
};


// Central error handler
const errorHandler = (err, req, res, next) => {

    // Determine the correct HTTP status code
    const statusCode = err.statusCode || err.status || 500;

    // Handle invalid JSON separately
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body"
        });
    }

    // Handle unexpected server errors safely
    if (statusCode >= 500) {
        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }

    // Handle validation errors and other client errors
    res.status(statusCode).json({
        success: false,
        message: err.message || "Request failed",
        ...(err.details && { errors: err.details })
    });
};


// Export middleware functions
module.exports = {
    validateBody,
    errorHandler
};
