
const knex = require("knex");

// Import database configuration
const config = require("./knexfile");

// Create database connection
const db = knex(config.development);

// Export database connection
module.exports = db;
