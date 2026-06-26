## Project Overview

This project is part of the **FlowTrack 360** backend development module. The application implements a basic REST API structure using **Node.js**, **Express.js**, and **PostgreSQL** following the MVC (Model-View-Controller) architecture.

The project includes:

* Student API Structure
* Product API Structure
* PostgreSQL Database Integration
* Route Documentation
* MVC Architecture

---

## Technologies Used

* Node.js
* Express.js
* PostgreSQL
* pg (PostgreSQL Driver)
* JavaScript

---

## Project Structure

```plaintext
BE-D8-002_Vinay/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── studentController.js
│   └── productController.js
│
├── models/
│   ├── studentModel.js
│   └── productModel.js
│
├── routes/
│   ├── studentRoutes.js
│   └── productRoutes.js
│
├── docs/
│   └── routeDocumentation.md
│
├── server.js
├── package.json
└── README.md
```

---

## Database Configuration

Database connection is configured in:

```javascript
config/db.js
```

Connection Details:

```javascript
user: "postgres"
host: "localhost"
database: "flowtrack360"
port: 5432
```

---

## PostgreSQL Tables

### Students Table

```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    course VARCHAR(100)
);
```

### Products Table

```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    price NUMERIC(10,2),
    category VARCHAR(100)
);
```

---

## API Endpoints

### Student API

#### Get All Students

```http
GET /api/students
```

Response:

```json
[
  {
    "id": 1,
    "name": "Vinay",
    "email": "vinay@gmail.com",
    "course": "NodeJS"
  }
]
```

---

### Product API

#### Get All Products

```http
GET /api/products
```

Response:

```json
[
  {
    "id": 1,
    "name": "Laptop",
    "price": 50000,
    "category": "Electronics"
  }
]
```

---

## MVC Components

### Models

* studentModel.js
* productModel.js

Responsible for database queries.

### Controllers

* studentController.js
* productController.js

Responsible for handling requests and responses.

### Database Configuration

* db.js

Responsible for PostgreSQL connection.

---

## Installation

Clone Repository

```bash
git clone <repository-url>
```

Navigate to Project

```bash
cd BE-D8-002_Vinay
```

Install Dependencies

```bash
npm install
```

---

## Running the Application

Start PostgreSQL Service.

Run the application:

```bash
node server.js
```

or

```bash
npm run dev
```

Expected Output:

```bash
Server running on port 3000
```

---

## Testing APIs

### Get Students

```http
GET http://localhost:3000/api/students
```

### Get Products

```http
GET http://localhost:3000/api/products
```

Use Postman or Thunder Client for testing.

---

## Features

* MVC Architecture
* PostgreSQL Integration
* Student Data Management
* Product Data Management
* REST API Structure
* Modular Code Organization

AIventra Software Solutions Pvt Ltd
