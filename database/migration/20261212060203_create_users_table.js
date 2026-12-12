
exports.up = async function (knex) {

    // Create the users table
    await knex.schema.createTable("users", (table) => {

        // Unique ID for every user
        table.increments("id").primary();

        // User's name
        table.string("name", 100).notNullable();

        // User's email (must be unique)
        table.string("email", 255).notNullable().unique();

        // User's age
        table.integer("age").notNullable();

    });
};


// Rollback migration: remove the users table
exports.down = async function (knex) {

    await knex.schema.dropTableIfExists("users");

};
