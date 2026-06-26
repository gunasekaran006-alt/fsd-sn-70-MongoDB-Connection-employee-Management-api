# fsd-sn-70-MongoDB-Connection-employee-Management-api

A RESTful backend API solution designed to build, host, and manage employee data records using Node.js, Express.js, and Mongoose.

## Features
- **Cloud Database**: Hosted and integrated with MongoDB Atlas cluster.
- **Strict Architecture**: Defined schemas, data validation, and models through Mongoose.
- **REST Endpoints**: Secure parsing of transactional JSON payloads.

## Prerequisites
Ensure that [Node.js](https://nodejs.org) is installed on your operating environment.

## Getting Started

1. **Clone the repository structure:**
   ```bash
   git clone https://github.com
   cd fsd-sn-70-MongoDB-Connection-employee-Management-api
   ```

2. **Dependency installation stage:**
   ```bash
   npm install
   ```

3. **Secure Environment Variables Configuration:**
   Create a `.env` configuration file in the project's root node:
   ```env
   PORT= your port id
   MONGO_URI=your_mongodb_atlas_connection_string
   ```

4. **Bootstrapping the live production-dev server:**
   ```bash
   npm run dev
   ```

## Application API Contracts

| Method | HTTP Endpoint URI | Processing Purpose |
| :--- | :--- | :--- |
| **POST** | `/api/employees` | Appends a single employee profile document |
| **GET** | `/api/employees` | Lists all existing employee collection entries |

### JSON Schema Blueprint (POST Request Body)
```json
{
  "name": "Jane Doe",
  "role": "Full Stack Developer",
  "department": "Engineering",
  "salary": 85000
}
```
