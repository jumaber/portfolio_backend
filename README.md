# Portfolio Backend API

A RESTful API powering the portfolio application, built with Node.js, Express, and MongoDB. It manages pages, projects, and cards, providing endpoints for CRUD operations and serves as the headless backend for the frontend application.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Prerequisites](#prerequisites)
4. [Installation](#installation)
5. [Environment Variables](#environment-variables)
6. [Available Scripts](#available-scripts)
7. [API Reference](#api-reference)

   * [Pages](#pages)
   * [Projects](#projects)
   * [Cards](#cards)
8. [Database Seeding](#database-seeding)
9. [Logging & Error Handling](#logging--error-handling)
10. [Deployment](#deployment)
11. [Contributing](#contributing)
12. [License](#license)

---

## Features

* CRUD operations for pages, projects, and cards
- Mongoose data models with nested schemas and rich-text support via Editor.js data blocks (
  [`Page.js`](src/models/Page.js):contentReference[oaicite:2]{index=2}, [`Project.js`](src/models/Project.js):contentReference[oaicite:3]{index=3})
* RESTful routing with Express routers in \[`routes/`]\(src/routes/pages.js, src/routes/projects.js, src/routes/cards.js)
* CORS configured for frontend origins
* Environment-based configuration with dotenv
* Seed script for populating development data (`seed.js`)

---

## Tech Stack

* **Node.js** (v16+)
* **Express** v5 (HTTP server)
* **MongoDB** Atlas or local MongoDB (data store)
* **Mongoose** (ODM for MongoDB)
* **CORS** (cross-origin resource sharing)
* **dotenv** (environment variable management)
* **morgan** (HTTP request logging)

---

## Prerequisites

* Node.js ≥ 16
* npm ≥ 8
* Access to a MongoDB instance (Atlas or local)

---

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/jumaber/portfolio_backend.git
   cd portfolio_backend
   ```
2. **Install dependencies**

   ```bash
   npm install
   ```

---

## Environment Variables

Create a `.env` file in the project root based on `.env.example`:

```ini
PORT=5005
MONGO_URI=<your MongoDB URI>
MONGO_DB=<your database name>
TOKEN_SECRET=<a long random string>
ADMIN_EMAIL=<your email>
ADMIN_PASSWORD=<your password>
ALLOW_SIGNUP=false
```

* `PORT` – port the server listens on (default: 5005)
* `MONGO_URI` – connection string for MongoDB Atlas or local
* `MONGO_DB` – database name, only needed if `MONGO_URI` does not already include one
* `TOKEN_SECRET` – signs login tokens; the server will not start without it
* `ADMIN_EMAIL` – the only email that can log in
* `ADMIN_PASSWORD` – creates the admin account, or resets its password, on startup; remove it once you can log in
* `ALLOW_SIGNUP` – set to `true` only while creating your own account, then turn it off

Creating, editing and deleting content always requires a login.

---

## Available Scripts

* `npm start` – start the server in production mode
* `npm run dev` – start with nodemon for hot reload (add script if desired)
* `npm test` – placeholder for test runner

---

## API Reference

Base URL: `https://portfolio-2025-wyed.onrender.com/api`

### Pages

| Method    | Endpoint       | Description                 |
| --------- | -------------- | --------------------------- |
| GET       | `/pages`       | Fetch all pages             |
| GET       | `/pages/:slug` | Fetch a single page by slug |
| POST      | `/pages`       | Create a new page           |
| PUT/PATCH | `/pages/:slug` | Update page by slug         |
| DELETE    | `/pages/:slug` | Delete page by slug         |

### Projects

| Method    | Endpoint           | Description                    |
| --------- | ------------------ | ------------------------------ |
| GET       | `/projects`        | Fetch all projects             |
| GET       | `/projects/:slug`  | Fetch a single project by slug |
| POST      | `/projects`        | Create a new project           |
| PUT/PATCH | `/projects/:slug`  | Update project by slug         |
| PATCH     | `/projects/id/:id` | Update project by ObjectID     |
| DELETE    | `/projects/:slug`  | Delete project by slug         |

### Cards

| Method | Endpoint            | Description               |
| ------ | ------------------- | ------------------------- |
| GET    | `/cards`            | Fetch all cards           |
| GET    | `/cards/:id`        | Fetch a card by ObjectID  |
| GET    | `/cards/slug/:slug` | Fetch a card by slug      |
| PUT    | `/cards/:id`        | Update a card by ObjectID |
| PUT    | `/cards/slug/:slug` | Update a card by slug     |

---

## Database Seeding

A standalone script at `seed.js` seeds the `pages` (and optionally `projects`) collections:

```bash
node seed.js
```

Seed data is sourced from `data/pagesData.js` (and `data/projectsData.js` if un-commented).

---

## Logging & Error Handling

* HTTP requests are logged with **morgan** in `dev` format
* API errors return JSON with an `error` message and appropriate HTTP status codes

---

## Deployment

1. Ensure environment vars are set in your hosting platform (Heroku, AWS, etc.)
2. Build step is not required—server runs Node directly
3. Example on Heroku:

   * Set `PORT` and `MONGO_URI` in config vars
   * Procfile: `web: node server.js`

---

## Contributing

1. Fork the repo & open a branch: `feature/my-endpoint`
2. Implement your changes & add tests
3. Submit a pull request against `main`

---

## License

MIT © Júlia Marí Bernaus
