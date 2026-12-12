
# Node.js JSON API Server

A beginner-friendly backend API built using Node.js,
Express.js, SQLite3 and Knex.js.

This project was developed as part of my Backend
Development (Node.js) internship.

## Features

- REST API using Express.js
- JSON request and response handling
- Request body validation using Zod
- Centralized error handling
- SQLite database integration
- Database migrations using Knex.js
- Seed scripts for sample data
- Parameterized database queries
- Duplicate email prevention
- Proper HTTP error responses

## Technologies Used

- Node.js
- Express.js
- SQLite3
- Knex.js
- Zod
- JavaScript

## Installation

Clone the repository:

git clone https://github.com/prasadat24hcompe-a11y/node-json-server.git

Navigate into the project:

cd node-json-server

Install dependencies:

npm install

## Database Setup

Run database migrations:

npx knex migrate:latest

Insert sample data:

npx knex seed:run

## Run the Server

npm start

Server runs at:

http://localhost:3000



## Sample POST Request

Endpoint:

POST /api/users

Request body:

{
  "name": "Prasad",
  "email": "prasad@example.com",
  "age": 21
}

## Database Structure

Table: users

- id: Integer, Primary Key
- name: String
- email: String, Unique
- age: Integer

## Error Handling

The API handles:

- Invalid request bodies
- Duplicate email addresses
- Invalid user IDs
- Users not found
- Unknown routes
- Unexpected server errors

Stack traces are not exposed in API responses.

## Author

Developed as part of my Backend Development
(Node.js) internship.
