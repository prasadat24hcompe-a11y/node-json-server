
const path = require("path");

module.exports = {
    development: {
        // Database type
        client: "sqlite3",

        // Database file location
        connection: {
            filename: path.join(
                __dirname,
                "database",
                "database.sqlite"
            )
        },

        // SQLite configuration
        useNullAsDefault: true,

        // Migration configuration
        migrations: {
            directory: path.join(
                __dirname,
                "database",
                "migrations"
            ),
            tableName: "knex_migrations"
        },

        // Seed configuration
        seeds: {
            directory: path.join(
                __dirname,
                "database",
                "seeds"
            )
        }
    }
};
