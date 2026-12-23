# Assignment 2: Personal Portfolio Management System with Express.js

**Student Name:** Tagay Talgar  
**Group:** SE-2511

## Objective
The objective of this assignment is to develop a backend application using **Node.js** and **Express.js** for managing personal portfolio profiles. The project demonstrates the **MVC (Model-View-Controller)** architecture, modular routing with `express.Router()`, custom middleware for request logging and input validation, and centralized error handling.

All functionality is accessible through RESTful HTTP endpoints and tested using **Postman** (no frontend is required).

---

## Project Setup

1. Initialize the Node.js project:
   ```bash
   npm init -y
   ```
2. Install Express:
   ```bash
   npm install express
   ```
3. Start the server:
   ```bash
   node app.js
   ```

The server listens on `http://localhost:3000`.

---

## Project Structure (MVC)

```text
Node.js_as2/
├── controllers/
│   └── profileController.js   # Request handling, ID parsing, HTTP responses
├── middleware/
│   ├── validateProfile.js     # Input validation for POST and PUT requests
│   └── errorHandler.js        # Centralized error-handling middleware
├── models/
│   └── profileModel.js        # In-memory data storage and CRUD methods
├── routes/
│   └── profileRoutes.js       # Modular routing via express.Router()
├── screenshots/               # Postman and terminal testing screenshots
├── .gitignore
├── app.js                     # Express app setup and server entry point
├── package.json
└── README.md
```

---

## API Endpoints

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all profiles | `200 OK` |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID | `200 OK`, `400 Bad Request`, `404 Not Found` |
| `POST` | `/api/profiles` | Create a new profile | `201 Created`, `400 Bad Request` |
| `PUT` | `/api/profiles/:id` | Update an existing profile | `200 OK`, `400 Bad Request`, `404 Not Found` |
| `DELETE` | `/api/profiles/:id` | Delete a profile | `200 OK`, `400 Bad Request`, `404 Not Found` |

### Profile Fields
Each profile contains:
- `id` — unique positive integer identifier
- `name` — full name (required string)
- `email` — valid email address (required string)
- `title` — professional title (required string)
- `bio` — short biography (required string)

---

## Implementation Steps & Postman Testing

### 1. Project Setup & Server Startup
Initialized the Node.js project, installed Express, organized the codebase into `models/`, `controllers/`, `routes/`, and `middleware/`, configured `express.json()` and request logging middleware in `app.js`, and started the server on port `3000`.

![Project Setup](screenshots/Снимок%20экрана%20(138).png)

![Server Running](screenshots/Снимок%20экрана%20(139).png)

### 2. GET `/api/profiles` — Retrieve All Profiles
Sends a `GET` request to fetch the list of all profiles stored in memory. Returns `200 OK` with a JSON array of profiles.

![GET All Profiles](screenshots/Снимок%20экрана%20(144).png)

### 3. GET `/api/profiles/1` — Retrieve Specific Profile
Fetches a single profile by its numeric ID (`1`). Returns `200 OK` with the matching JSON object.

![GET Profile by ID](screenshots/Снимок%20экрана%20(145).png)

### 4. POST `/api/profiles` — Create New Profile (Valid Request)
Creates a new profile after passing validation middleware (`validateProfile.js`). Returns `201 Created` with the newly created profile object (`id: 4`).

![POST Valid Profile](screenshots/Снимок%20экрана%20(151).png)

### 5. PUT `/api/profiles/4` — Update Existing Profile
Updates an existing profile (`id: 4`) with new validated JSON data. Returns `200 OK` with the updated profile.

![PUT Update Profile](screenshots/Снимок%20экрана%20(152).png)

### 6. DELETE `/api/profiles/4` — Delete Profile
Removes the profile with `id: 4` from the in-memory array. Returns `200 OK` with a confirmation message and the deleted profile object.

![DELETE Profile](screenshots/Снимок%20экрана%20(153).png)

### 7. Validation Error Handling (`400 Bad Request`)
Sending a `POST` request with missing or empty required fields triggers `validateProfile.js`, returning `400 Bad Request` with a clear JSON error message listing the missing fields (`name`, `email`, `title`, `bio`).

![400 Bad Request](screenshots/Снимок%20экрана%20(146).png)

### 8. Nonexistent Resource (`404 Not Found`)
Requesting a profile ID that does not exist (`GET /api/profiles/999`) returns `404 Not Found` with a structured JSON error response.

![404 Not Found Profile](screenshots/Снимок%20экрана%20(149).png)

### 9. Unknown Route (`404 Not Found`)
Sending a request to an undefined route (`GET /`) is caught by the fallback 404 middleware in `app.js` and returns a structured JSON error response.

![404 Unknown Route](screenshots/Снимок%20экрана%20(143).png)

---

## Error Handling Strategy
- **400 Bad Request:** Returned when required profile fields are missing or empty, email format is invalid, profile ID is not a positive integer, or request JSON syntax is malformed.
- **404 Not Found:** Returned when a requested profile ID does not exist or when an unknown route is accessed.
- **500 Internal Server Error:** Handled by the centralized error-handling middleware (`middleware/errorHandler.js`) registered at the end of the middleware chain in `app.js`.

---

## Summary of Work Process
During this assignment, I built a modular RESTful backend application in Node.js and Express.js following the MVC architecture. Separating data management (`models/`), business logic (`controllers/`), route definitions (`routes/` via `express.Router()`), and cross-cutting concerns (`middleware/`) kept `app.js` clean and maintainable. All CRUD operations and error scenarios (`400` and `404`) were tested and verified in Postman, confirming accurate HTTP status codes and JSON responses.