# Back-end with MVC Architecture

This project is structured using the **MVC (Model–View–Controller)** architecture.

- **View**: Responsible for validating and formatting inputs and outputs. In an MVC architecture adapted for a back-end without UI, the “View” layer does not exist in the traditional sense. Input validation and error handling typically happen inside the Controller.  
- **Model**: Contains business rules and communicates with the repository.  
- **Controller**: The main layer that calls the View, interacts with the Model, and handles errors.

## 🚀 Features

- **47 unit tests**
- **DTOs**
- **In-memory and PostgreSQL repositories**
- **Interfaces for services and repositories**
- **Route organization**
- **Company and module isolation to support future migrations**

## 🗄️ Database & Migrations

This project use **Docker** to provision a PostgreSQL instance.

Migrations are located in:

```
src/database/migrate
```

Run migrations with:

```
npm run migrate
```

A Docker volume is used to persist the database data.

## 🛠️ Tools & Technologies

- **Node**
- **pg** — PostgreSQL client for Node.js  
- **Docker** — Database provisioning  
- **PostgreSQL**  
- **DBeaver** — Database visualization  
- **Jest** — Unit testing framework  

## 📦 Project Overview

This project includes:

- Clear separation of layers following MVC  
- Configurable repositories (in-memory or PostgreSQL)  
- Abstractions for services and repositories  
- Modular architecture to ensure scalability  
- Database migration flow for schema versioning  

## 🧪 Testing

The project includes **47 unit tests**, covering:

- Business rules  
- Controllers  
- Input/output validation

Run tests with:

```
npm test
```

## 📚 Additional Notes

- DBeaver is used to inspect tables and stored data.
- The structure isolates company logic and specific modules for easier future migration.

## ▶️ How to Run the Project

Before starting the application, make sure Docker is installed and running.

### 1. Start PostgreSQL using Docker
This project relies on Docker to provision the PostgreSQL database.

Run:
```
docker-compose up --build -d
```

### 2. Run the database migrations
```
npm run migrate
```

### 3. Start the application in development mode
The server will start on port **3000**.
