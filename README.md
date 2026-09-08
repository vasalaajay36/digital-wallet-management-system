# Digital Wallet Management System

A full-stack digital wallet application built with **React**, **Spring Boot**, and **PostgreSQL**. The system provides user authentication, wallet balance management, money transfers, and transaction history through REST APIs and a modern React interface.

> **Note:** This is a digital wallet management system. It does not implement blockchain technology or cryptocurrency transactions.

## ✨ Features

### Authentication
- User registration and login
- BCrypt password hashing
- Duplicate email validation
- Server-side input validation
- Email and password validation

### Wallet
- Automatic wallet creation during signup
- View wallet balance
- Add money to wallet
- Send money between users
- Insufficient-balance validation
- Positive-amount validation

### Transactions
- Record wallet deposits
- Record money transfers
- View transaction history
- Transactions ordered by newest first

### Frontend
- React + Vite
- Login and signup interface
- Dashboard
- Wallet balance display
- Add Money modal
- Send Money interface
- Transaction history
- Logout functionality
- Responsive fintech-style UI

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Java, Spring Boot |
| API | REST |
| Database | PostgreSQL |
| ORM | Spring Data JPA / Hibernate |
| Security | BCrypt password hashing |
| Build Tool | Maven |
| Version Control | Git / GitHub |

## 🏗️ Project Structure

```text
digital-wallet-management-system/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── crypto_wallet/
│       │       ├── controller/
│       │       ├── dto/
│       │       ├── entity/
│       │       └── service/
│       │
│       └── resources/
│
├── frontend-react/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── pom.xml
├── mvnw
├── mvnw.cmd
├── .gitignore
└── application.properties.example
```

## 🔄 Application Flow

```text
React Frontend
      │
      │ HTTP / REST API
      ▼
Spring Boot Backend
      │
      ├── Controllers
      ├── Services
      └── JPA Repositories
              │
              ▼
        PostgreSQL Database
```

## 🔌 REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Authenticate a user |

### Wallet

| Method | Endpoint | Description |
|---|---|---|
| POST | `/wallet/create/{userId}` | Create a wallet |
| GET | `/wallet/{userId}` | Get wallet balance |
| POST | `/wallet/add/{userId}/{amount}` | Add money |
| POST | `/wallet/send/{senderId}/{receiverId}/{amount}` | Send money |

### Transactions

| Method | Endpoint | Description |
|---|---|---|
| GET | `/transaction/{userId}` | Get user's transaction history |

## 🗄️ Database

The application uses PostgreSQL with three main tables:

### `users`
- `id`
- `username`
- `email`
- `password`

### `wallets`
- `id`
- `user_id`
- `balance`

### `transactions`
- `id`
- `sender_id`
- `receiver_id`
- `amount`
- `type`
- `timestamp`

Wallet balances use `BigDecimal` in Java and PostgreSQL `numeric(19,2)` for monetary values.

## ⚙️ Backend Setup

### Prerequisites

Install:
- Java 17+
- PostgreSQL
- Maven (optional; Maven Wrapper is included)

### 1. Create the database

Create a PostgreSQL database named:

```text
loginapp
```

### 2. Configure environment variables

The actual `application.properties` is intentionally excluded from GitHub because it contains local database configuration.

```bash
export DB_URL="jdbc:postgresql://localhost:5432/loginapp"
export DB_USERNAME="your_postgres_username"
export DB_PASSWORD="your_postgres_password"
```

The repository contains `src/main/resources/application.properties.example` as a safe configuration template.

### 3. Start the backend

From the project root:

```bash
./mvnw spring-boot:run
```

Backend:

```text
http://localhost:8080
```

## ⚛️ Frontend Setup

Open another terminal:

```bash
cd frontend-react
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

The React frontend communicates with the Spring Boot backend on port `8080`.

## 🧪 Testing

Run backend tests from the project root:

```bash
./mvnw clean test
```

A successful build should end with:

```text
BUILD SUCCESS
```

## 🔐 Security Notes

- Passwords are hashed using BCrypt before being stored.
- Database credentials are kept outside the committed `application.properties`.
- Input validation is applied to signup and login requests.
- CORS is configured for the local React development server.

### Current authentication limitation

The current implementation verifies login credentials but does not yet use JWT, server-side sessions, or refresh tokens. The frontend currently maintains login state on the client side.

This is a planned area for future improvement.

## 🚀 Future Improvements

- JWT or secure session-based authentication
- Role-based authorization
- Global exception handling with cleaner API error responses
- DTO-based responses to avoid exposing sensitive data
- Stronger authorization so users can only access their own wallets
- Optimistic locking/concurrency protection for simultaneous transfers
- More comprehensive unit and integration tests
- Docker/cloud deployment
- Production database configuration
- OpenAPI/Swagger API documentation

## 📌 Project Highlights

This project demonstrates practical experience with:

- Full-stack application development
- React frontend development
- Spring Boot REST API development
- PostgreSQL database integration
- Spring Data JPA / Hibernate
- BCrypt password hashing
- Request validation
- Database relationships
- Transaction management
- Git and GitHub workflow


---

If you found this project useful, consider giving it a ⭐ on GitHub.

---

## 📸 Screenshots

### Login & Signup

![Login and Signup](screenshots/login-signup.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Add Money

![Add Money](screenshots/add-money.png)

### Transaction History

![Transaction History](screenshots/transaction-history.png)

---

## 👨‍💻 Author

**Vasala Ajay**

- GitHub: [@vasalaajay36](https://github.com/vasalaajay36)
