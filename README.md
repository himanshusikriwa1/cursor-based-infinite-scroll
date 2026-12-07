# Cursor-Based Infinite Scrolling

A full-stack Employee Management Application built to understand and implement cursor-based pagination and infinite scrolling using React.js, Java, Spring Boot, and MySQL.

## Project Overview

This project demonstrates how to efficiently load large datasets using cursor-based pagination instead of traditional offset-based pagination.

The application will display employee records and automatically load more records as the user scrolls down.

## Tech Stack

### Backend
- Java 17
- Spring Boot 4
- Spring Web
- Spring Data JPA
- Hibernate
- MySQL 9
- Maven

### Frontend (Planned)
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

- [x] GitHub repository setup
- [x] Java 17 configuration
- [x] Spring Boot project setup
- [x] Maven Wrapper configuration
- [x] MySQL database setup
- [x] Spring Boot and MySQL connection
- [ ] Employee Entity and Repository
- [ ] Employee CRUD APIs
- [ ] Cursor-based pagination API
- [ ] React frontend setup
- [ ] Infinite scrolling implementation
- [ ] Search and filtering
- [ ] Testing and optimization

## Getting Started

### Prerequisites

- Java 17
- MySQL
- Git
- Node.js (for frontend)
  
### 1. Clone the Repository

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

```text
http://localhost:8080
```

## Cursor Pagination (Planned)

The intended API structure:

```http
GET /api/employees?cursor=0&limit=20
```

Expected response:

```json
{
  "content": [],
  "nextCursor": 20,
  "hasMore": true
}
```

The backend will fetch records using the last retrieved employee ID as the cursor and return the next set of records.

## Learning Objectives

- Understand offset pagination vs cursor pagination.
- Build REST APIs using Spring Boot.
- Work with MySQL using Spring Data JPA.
- Implement infinite scrolling in React.
- Understand Intersection Observer.
- Handle API