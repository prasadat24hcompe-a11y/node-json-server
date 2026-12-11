
const { z } = require("zod");

// Define rules for user information
const userSchema = z.object({
    name: z.string()
        .min(2, "Name must contain at least 2 characters"),

    email: z.string()
        .email("Please enter a valid email address"),

    age: z.number()
        .min(18, "Age must be at least 18")
        .max(60, "Age cannot be greater than 60")
});

// Export the schema so server.js can use it
module.exports = { userSchema };
