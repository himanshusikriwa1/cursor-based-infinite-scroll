# Cursor-Based Infinite Scrolling

A full-stack Employee Management Application built to learn and implement cursor-based pagination and infinite scrolling using **React Native, Expo, TypeScript, Java, Spring Boot, and MySQL**.

The project demonstrates how to efficiently retrieve large datasets using cursor-based pagination and progressively display records in a mobile application.

## Project Overview

Traditional pagination commonly uses page numbers and offsets to retrieve records. Cursor-based pagination uses a reference point (cursor) to fetch the next set of records.

This project implements cursor-based pagination in Spring Boot and integrates it with a React Native mobile application using FlatList.

The main objective is to understand backend pagination, frontend API integration, mobile UI development, and efficient data loading.

## Tech Stack

### Backend
- Java 17
- Spring Boot 4
- Spring Web
- Spring Data JPA
- Hibernate
- MySQL 9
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

## Mobile Frontend Implementation

The mobile application uses React Native FlatList to display employee records.

### Infinite Scrolling Flow

1. Fetch the first batch of employees.
2. Store the returned records in React state.
3. Read `nextCursor` and `hasMore` from the API response.
4. Detect when the user reaches the end of the list using `onEndReached`.
5. Request the next batch using the previous `nextCursor`.
6. Append new records to the existing employee list.
7. Stop requesting when `hasMore` becomes `false`.

### API Integration

Axios is configured through a centralized API service.

API configuration is maintained in:

`frontend/src/config/api.ts`

The API URL can be supplied through an environment variable.

Example:

```typescript
const API_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:8080";

export default API_URL;
```

Create `frontend/.env.local` for local development:

```env
EXPO_PUBLIC_API_URL=http://YOUR_LOCAL_IP:8080
```

Use your development machine's reachable local IP instead of `YOUR_LOCAL_IP`.

**Device networking:**

| Environment | API URL |
|---|---|
| Android Emulator | `http://10.0.2.2:8080` |
| iOS Simulator | `http://localhost:8080` |
| Physical Android/iPhone | `http://YOUR_LOCAL_IP:8080` |

For physical-device testing, the phone and development machine should be connected to the same accessible network.

Do not commit `.env.local`, database passwords, or production secrets.

## Getting Started

### Prerequisites

- Java 17
- MySQL 9
- Node.js and npm
- Git
- Expo Go (for physical-device testing)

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
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.open-in-view=false
```

Set database credentials as environment variables before starting the backend.

### 4. Run Backend

```bash
cd backend

./mvnw spring-boot:run
```

Backend URL:

`http://localhost:8080`

### 5. Run Mobile Frontend

Open another terminal:

```bash
cd frontend

npm install
```

Create `frontend/.env.local` and configure the backend URL:

```env
EXPO_PUBLIC_API_URL=http://YOUR_LOCAL_IP:8080
```

Start Expo:

```bash
npx expo start --clear
```

Scan the QR code using Expo Go on your Android or iOS device.

Make sure the mobile device can reach the backend API.

### 6. Verify TypeScript

From the frontend directory:

```bash
npx tsc --noEmit
```

## Learning Objectives

- Understand offset pagination vs cursor pagination.
- Build REST APIs using Spring Boot.
- Work with MySQL using Spring Data JPA.
- Understand Controller, Service, and Repository layers.
- Implement cursor-based pagination.
- Understand the limit + 1 pagination technique.
- Build mobile applications using React Native and Expo.
- Use TypeScript interfaces for API responses.
- Integrate REST APIs using Axios.
- Implement infinite scrolling with FlatList.
- Handle loading, error, and empty states.
- Implement search and pull-to-refresh.
- Prevent duplicate API requests.
- Understand mobile application networking.
- Optimize frontend and backend performance.

## Author

**Himanshu Kumar**

Software Engineer | React.js | React Native | Java | Spring Boot