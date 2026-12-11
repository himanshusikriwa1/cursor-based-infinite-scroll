# Cursor-Based Infinite Scrolling

A full-stack Employee Management Application built to learn and implement cursor-based pagination, Redis caching, and infinite scrolling using **React Native, Expo, TypeScript, Java, Spring Boot, MySQL, and Redis**.

The project demonstrates how to efficiently retrieve large datasets using cursor-based pagination, cache API responses using Redis, and progressively display records in a mobile application.

## Project Overview

Traditional pagination commonly uses page numbers and offsets to retrieve records. Cursor-based pagination uses a reference point (cursor) to fetch the next set of records.

This project implements cursor-based pagination in Spring Boot and integrates it with a React Native mobile application using FlatList.

Redis is integrated with Spring Boot caching to store frequently requested employee pages and reduce repeated database queries.

The main objective is to understand backend pagination, caching, frontend API integration, mobile UI development, and efficient data loading.

## Tech Stack

### Backend
- Java 17
- Spring Boot 4
- Spring Web
- Spring Data JPA
- Hibernate
- Spring Cache
- Spring Data Redis
- MySQL 9
- Redis 7
- Maven

### Mobile Frontend
- React Native
- Expo
- TypeScript
- React Native Paper (Material Design 3)
- Lucide React Native
- Axios
- React Hooks
- FlatList

### Development Tools
- Docker
- Postman
- Git and GitHub

## Project Structure

```text
cursor-based-infinite-scroll/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── .mvn/
│   ├── mvnw
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   ├── screens/
│   │   ├── services/
│   │   ├── theme/
│   │   └── types/
│   ├── assets/
│   ├── App.tsx
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

## Current Progress

### Backend — Completed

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
- [x] Limit + 1 pagination technique
- [x] Postman API testing
- [x] Verified multiple cursor pages and hasMore behavior
- [x] Redis integration using Docker
- [x] Spring Cache configuration
- [x] Redis connection configuration
- [x] Cache employee pagination responses using `@Cacheable`
- [x] Generate cache keys using cursor and limit
- [x] Invalidate employee pagination cache using `@CacheEvict`
- [x] Employee response serialization for Redis caching

### Mobile Frontend — Completed

- [x] Expo project setup
- [x] TypeScript configuration
- [x] React Native Paper integration
- [x] Lucide icon integration
- [x] Centralized API configuration
- [x] Employee and pagination TypeScript interfaces
- [x] Axios API service
- [x] Employee directory screen
- [x] Dashboard and employee card UI
- [x] Backend and mobile app integration
- [x] Android physical device connectivity
- [x] Employee search
- [x] Initial loading and error handling
- [x] Pull-to-refresh implementation
- [x] FlatList pagination event wiring

### In Progress

- [ ] Finalize automatic infinite-scroll behavior
- [ ] Prevent duplicate pagination requests
- [ ] Verify pagination across all pages on a physical device
- [ ] Improve search and filtering
- [ ] Final UI/UX refinements

### Planned

- [ ] Add employee details screen
- [ ] Add automated frontend and backend tests
- [ ] Performance optimization
- [ ] Production API configuration
- [ ] Deployment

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
    },
    {
      "id": 3,
      "name": "Priya Sharma",
      "email": "priya@gmail.com",
      "department": "HR",
      "salary": 55000
    }
  ],
  "nextCursor": 3,
  "hasMore": true
}
```

The response is illustrative. Actual records and IDs depend on the database.

## Cursor Pagination Logic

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

## Redis Caching Implementation

Redis is used as an in-memory cache for employee cursor pagination responses.

Spring Boot caching annotations are used to integrate Redis with the employee service.

### Cache Configuration

Redis connection properties are configured in `application.properties`:

```properties
spring.data.redis.host=localhost
spring.data.redis.port=6379
```

Caching is enabled using:

```java
@EnableCaching
```

### Cache Employee Pages

The `@Cacheable` annotation caches the response returned by the cursor pagination service.

```java
@Cacheable(
    cacheNames = "employeePages",
    key = "#cursor + '-' + #limit"
)
public EmployeePageResponse getEmployeesByCursor(Long cursor, int limit) {
    // Existing cursor pagination logic
}
```

The cache key contains both cursor and limit.

For example:

| Request | Cache Key |
|---|---|
| cursor=0, limit=2 | `employeePages::0-2` |
| cursor=2, limit=2 | `employeePages::2-2` |
| cursor=4, limit=2 | `employeePages::4-2` |

### Cache Invalidation

When a new employee is created, existing employee pagination cache entries are cleared.

```java
@CacheEvict(
    cacheNames = "employeePages",
    allEntries = true
)
public Employee createEmployee(Employee employee) {
    return employeeRepository.save(employee);
}
```

This prevents previously cached pagination responses from being reused after creating a new employee.

### Redis Caching Flow

1. The frontend requests an employee page.
2. Spring checks Redis for the requested cache key.
3. If the cache entry exists, the cached response is returned.
4. If the cache entry does not exist, Spring fetches the data from MySQL.
5. The response is stored in Redis.
6. When a new employee is created, the employee pagination cache is cleared.

### Cache Behavior

| Scenario | Behavior |
|---|---|
| First request | Cache MISS