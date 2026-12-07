# Cursor-Based Infinite Scrolling

A full-stack Employee Management Application built to learn and implement cursor-based pagination and infinite scrolling using React.js, Java, Spring Boot, and MySQL.

## Project Overview

This project demonstrates how to efficiently load large datasets using cursor-based pagination instead of traditional offset-based pagination.

The application displays employee records and automatically loads more records as the user scrolls down.

## Tech Stack

### Backend
- Java 17
- Spring Boot 4
- Spring Web
- Spring Data JPA
- Hibernate
- MySQL 9
- Maven

### Frontend
- React.js (planned)
- JavaScript
- Vite
- React Hooks
- Intersection Observer API
- Axios

## Project Structure

```text
cursor-based-infinite-scroll/
│
├── backend/
│   ├── src/
│   ├── .mvn/
│   ├── mvnw
│   └── pom.xml
│
├── frontend/
│
└── README.md
```

## Current Progress

### Completed
- [x] GitHub repository setup
- [x] Java 17 configuration
- [x] Spring Boot project setup
- [x] Maven Wrapper configuration
- [x] MySQL database setup
- [x] Spring Boot and MySQL connection
- [x] Employee Entity
- [x] Employee Repository
- [x] Employee Service
- [x] Employee Controller
- [x] GET API to retrieve employees
- [x] POST API to create employees
- [x] Tested APIs using Postman

### In Progress
- [ ] Cursor-based pagination API
- [ ] React frontend setup
- [ ] Infinite scrolling implementation
- [ ] Search and filtering
- [ ] API error handling
- [ ] Testing and optimization

## Backend APIs

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Retrieve all employees |
| POST | `/api/employees` | Create a new employee |

### Create Employee

**POST** `/api/employees`

Request Body:

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@gmail.com",
  "department": "Engineering",
  "salary": 65000
}
```

### Get Employees

**GET** `/api/employees`

Returns a list of employee records.

## Getting Started

### Prerequisites

- Java 17
- MySQL
- Git
- Node.js (for frontend)

### 1. Clone Repository

```bash
git clone https://github.com/himanshusikriwa1/cursor-based-infinite-scroll.git

cd cursor-based-infinite-scroll
```

### 2. Create MySQL Database

```sql
CREATE DATABASE infinite_scroll;
```

### 3. Configure Database Connection

Update `backend/src/main/resources/application.properties`:

```properties
spring.application.name=infinite-scroll

spring.datasource.url=jdbc:mysql://localhost:3306/infinite_scroll
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.open-in-view=false
```

Set your database credentials as environment variables.

### 4. Run Backend

```bash
cd backend

./mvnw spring-boot:run
```

Backend URL:

`http://localhost:8080`

## Cursor Pagination (Planned)

The intended API structure:

```http
GET /api/employees?cursor=0&limit=20
```

Expected response structure:

```json
{
  "content": [],
  "nextCursor": 20,
  "hasMore": true
}
```

The backend will retrieve records using the last returned employee ID as the cursor and fetch the next batch.

The actual `nextCursor` will be the ID of the last employee returned, not necessarily 20.

## Learning Objectives

- Understand offset pagination vs cursor pagination.
- Build REST APIs using Spring Boot.
- Work with MySQL using Spring Data JPA.
- Understand Controller, Service and Repository layers.
- Implement cursor-based pagination.
- Implement infinite scrolling in React.
- Understand the Intersection Observer API.
- Handle API loading states and errors.
- Optimize frontend and backend performance.

## Author

Himanshu Kumar

Software Engineer | React.js | React Native | Java | Spring Boot