# Cursor-Based Infinite Scrolling

A full-stack Employee Management Application built to learn and implement cursor-based pagination and infinite scrolling using React.js, Java, Spring Boot, and MySQL.

## Project Overview

This project demonstrates how to efficiently load large datasets using cursor-based pagination instead of traditional offset-based pagination.

The application displays employee records and is designed to automatically load more records as the user scrolls down.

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
- React.js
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
- [x] GET API to retrieve all employees
- [x] POST API to create employees
- [x] Cursor-based pagination API
- [x] Tested APIs using Postman
- [x] Verified multiple cursor pages and `hasMore` behavior

### Pending
- [ ] React frontend setup
- [ ] Employee list UI
- [ ] Infinite scrolling using Intersection Observer
- [ ] Search and filtering
- [ ] API loading and error handling
- [ ] Frontend and backend integration
- [ ] Testing and performance optimization

## Backend APIs

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Retrieve all employees |
| POST | `/api/employees` | Create a new employee |
| GET | `/api/employees/cursor` | Retrieve employees using cursor pagination |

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

### Get All Employees

**GET** `/api/employees`

Returns a list of all employee records.

### Get Employees Using Cursor Pagination

**GET** `/api/employees/cursor?cursor=0&limit=2`

Example response:

```json
{
  "content": [
    {
      "id": 1,
      "name": "Rahul Sharma",
      "email": "rahul@gmail.com",
      "department": "Engineering",
      "salary": 65000
    }
  ],
  "nextCursor": 1,
  "hasMore": true
}
```

The example response is illustrative; actual employee records and IDs depend on the database.

### Cursor Pagination Logic

1. The first request starts with `cursor=0`.
2. The backend fetches employees whose IDs are greater than the cursor.
3. Records are sorted by ID in ascending order.
4. The backend fetches `limit + 1` records to determine whether more data exists.
5. If an extra record exists, it is removed from the response and `hasMore` is set to `true`.
6. `nextCursor` is set to the ID of the last employee returned.
7. The frontend uses this cursor to request the next batch.

**Important:**
- `cursor` is exclusive: the next query retrieves records with IDs greater than the cursor.
- `nextCursor` is the last returned employee ID, not the number of records.
- `hasMore: false` means there are no more records available.

## Getting Started

### Prerequisites

- Java 17
- MySQL
- Git
- Node.js and npm (for frontend)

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

Set your database credentials as environment variables before running the backend.

### 4. Run Backend

```bash
cd backend

./mvnw spring-boot:run
```

Backend URL:

`http://localhost:8080`

## Learning Objectives

- Understand offset pagination vs cursor pagination.
- Build REST APIs using Spring Boot.
- Work with MySQL using Spring Data JPA.
- Understand Controller, Service, and Repository layers.
- Implement cursor-based pagination.
- Understand the `limit + 1` pagination technique.
- Implement infinite scrolling in React.
- Understand the Intersection Observer API.
- Handle API loading states and errors.
- Optimize frontend and backend performance.

## Author

**Himanshu Kumar**

Software Engineer | React.js | React Native | Java | Spring Boot
