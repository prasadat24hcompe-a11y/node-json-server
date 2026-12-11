# Node.js JSON API Server

## About the Project

This project is a backend REST API server built using Node.js and Express.js.

It was developed as part of my Backend Development internship.

The application provides multiple GET and POST API endpoints, validates incoming request data using Zod, and uses centralized error handling to return clear JSON error responses.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Zod
- JSON
- Git and GitHub

## Features

- Multiple GET API routes.
- POST API route for user information.
- Schema validation using Zod.
- Validation of name, email, and age.
- Centralized error-handling middleware.
- Custom JSON error responses.
- 404 handling for unknown routes.
- Malformed JSON request handling.
- No stack traces exposed in API responses.


## User Validation Rules

The POST /api/users endpoint accepts:

- name: Required string with at least 2 characters.
- email: Required valid email address.
- age: Required number between 18 and 60.

### Example Request

```json
{
  "name": "Prasad",
  "email": "prasad@gmail.com",
  "age": 21
}
```

### Successful Response

```json
{
  "success": true,
  "message": "User information is valid!",
  "user": {
    "name": "Prasad",
    "email": "prasad@gmail.com",
    "age": 21
  }
}
```

## Error Handling

The application uses a centralized error handler to manage errors.

It handles:

- Invalid request data (400 Bad Request).
- Malformed JSON (400 Bad Request).
- Unknown routes (404 Not Found).
- Unexpected server errors (500 Internal Server Error).

Error responses are returned in JSON format without exposing stack traces.

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/prasadat24hcompe-a11y/node-json-server.git
```

2. Navigate into the project:

```bash
cd node-json-server
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

The server runs at:

http://localhost:3000


## Learning Outcomes

Through this project, I learned:

- Creating REST API endpoints using Express.js.
- Handling GET and POST requests.
- Validating request bodies using Zod.
- Creating reusable validation middleware.
- Implementing centralized error handling.
- Returning meaningful JSON error responses.
- Handling malformed JSON and unknown routes.
- Managing projects using Git and GitHub.

## Author

Developed as part of my Backend Development (Node.js) internship.
