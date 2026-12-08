
# ♻️ RecycleX – Smart Recycling Management System

RecycleX is a full-stack web application designed to simplify and manage recycling operations. It helps users manage recyclable waste collection requests, track recycling facilities, monitor processing activities, and view recycling-related analytics through an interactive dashboard.

## 🚀 Features

- **User Authentication:** Secure user registration and login using JWT authentication.
- **Dashboard:** Interactive dashboard displaying recycling statistics and activities.
- **Collection Management:** Create and manage recyclable waste collection requests.
- **Facility Management:** View and manage recycling facility information.
- **Processing Management:** Track recycling batches and processing activities.
- **Admin Dashboard:** Administrative controls and analytics for monitoring operations.
- **Rewards Page:** Dedicated page for recycling-related rewards.
- **Responsive Interface:** User-friendly frontend interface.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- CSS
- Redux Toolkit
- Axios

### Backend
- Java
- Spring Boot 3.2.5
- Spring Security
- Spring Data JPA
- JWT Authentication
- Maven

### Database
- MySQL

## 📁 Project Structure

```text
RecycleX/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── store/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ThoulathIrfana/RecycleX.git
```

```bash
cd RecycleX
```

### 2. Database Configuration

- Install and start MySQL.
- Create a database named `recyclex_db`.
- Configure the database connection using environment variables.

### 3. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Configure the following environment variables before starting the application:

```text
DB_URL=jdbc:mysql://localhost:3306/recyclex_db?createDatabaseIfNotExist=true
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secure_jwt_secret
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend server:

```text
http://localhost:8080
```

### 4. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

Frontend application:

```text
http://localhost:3000
```

## 🔐 Security

- JWT-based authentication.
- Spring Security for backend access control.
- Database credentials and JWT secrets are configured through environment variables.
- Sensitive configuration files should not be committed to version control.

## 🎯 Project Objective

The main objective of RecycleX is to provide a centralized platform for managing recycling activities efficiently. It aims to improve waste collection coordination, recycling facility management, processing tracking, and operational monitoring.

## 👩‍💻 Developer

**Thoulath Irfana M**

- GitHub: [ThoulathIrfana](https://github.com/ThoulathIrfana)
- LinkedIn: [Thoulath Irfana M](https://www.linkedin.com/in/thoulath-irfana-m-5a3966327/)

## 📄 License

This project is available for learning and educational purposes.
