# Node.js Authentication Service (PostgreSQL)

A RESTful authentication service built with **Node.js, Express.js, and PostgreSQL**.

This project implements authentication and user management using a relational database and a repository-based architecture.

## Features

- User registration and login
- JWT-based authentication
- Access token and refresh token handling
- Password hashing
- Protected routes
- User management
- PostgreSQL database integration
- Database migrations
- Repository pattern for database operations
- Swagger API documentation

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- pg
- JSON Web Token (JWT)
- bcrypt
- Swagger

## Project Structure

```text
migrations/
src/
├── configs/
├── middlewares/
├── modules/
│   ├── auth/
│   └── users/
├── repositories/
└── utils/
```

## Installation

```bash
git clone https://github.com/Agony-snt/nodejs-auth-service-postgresql.git
cd nodejs-auth-service-postgresql
npm install
```

Create a `.env` file and configure your PostgreSQL connection and other required environment variables.

## Database Setup

Make sure PostgreSQL is installed and running.

Run the project's database migrations using the migration process configured in the repository.

## Run the Project

```bash
npm run dev
```

## API Documentation

Swagger documentation is included in the project.

## Purpose

This project was developed to practice relational database design, SQL queries, database migrations, repository pattern, and backend authentication using PostgreSQL.
