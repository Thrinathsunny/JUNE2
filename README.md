# DocFlow Assignment

A full-stack multi-tenant document management system built using **Node.js, Express, TypeScript, React, PostgreSQL, TypeORM, and Docker**.

The application allows tenants to securely submit documents using API Keys while providing an Admin Dashboard to manage tenants, API credentials, and subscription usage.

---

# Features

## Backend

- Multi-tenant architecture
- API Key authentication
- Secure API Key hashing (SHA-256)
- Document submission API
- Tenant management
- Subscription usage tracking
- API Key generation
- API Key rotation
- API Key revocation
- PostgreSQL persistence
- TypeORM migrations
- Docker support

## Frontend

- React Admin Dashboard
- View tenants
- View subscription details
- View API credentials
- Generate API Keys
- Rotate API Keys
- Revoke API Keys

---

# Technology Stack

## Backend

- Node.js
- Express.js
- TypeScript
- TypeORM
- PostgreSQL

## Frontend

- React
- Vite
- Axios
- TypeScript

## Infrastructure

- Docker
- Docker Compose
- Nginx

---

# Project Structure

```
docflow-assignment/
│
├── backend/
│   ├── src/
│   ├── Dockerfile
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── package.json
│   └── .env.example
│
├── docker-compose.yml
├── README.md
└── DESIGN.md
```

---

# Running the Project

## Using Docker (Recommended)

Clone the repository

```bash
git clone <repository-url>
```

Go to the project

```bash
cd docflow-assignment
```

Build and start containers

```bash
docker compose up --build
```

Run database migrations

```bash
docker compose exec backend npm run migration:run
```

Seed sample data

```bash
docker compose exec backend npm run seed
```

The application will be available at:

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:5000
```

---

# Running Locally

## Backend

Navigate to backend

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create `.env`

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=docflow
```

Run migrations

```bash
npm run migration:run
```

Seed sample data

```bash
npm run seed
```

Start backend

```bash
npm run dev
```

---

## Frontend

Navigate to frontend

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000
```

Start frontend

```bash
npm run dev
```

---

# Environment Variables

## Backend

| Variable | Description |
|----------|-------------|
| PORT | Backend Port |
| DB_HOST | PostgreSQL Host |
| DB_PORT | PostgreSQL Port |
| DB_USERNAME | PostgreSQL Username |
| DB_PASSWORD | PostgreSQL Password |
| DB_DATABASE | PostgreSQL Database |

---

## Frontend

| Variable | Description |
|----------|-------------|
| VITE_API_URL | Backend Base URL |

---

# API Endpoints

## Health Check

```
GET /health
```

---

## Document API

Submit a document

```
POST /documents
```

Headers

```
Authorization: Bearer <API_KEY>
Content-Type: application/json
```

Example Request

```json
{
    "title": "Invoice",
    "amount": 1000
}
```

---

# Admin APIs

## Get all tenants

```
GET /admin/tenants
```

---

## Get tenant details

```
GET /admin/tenant/:tenantId
```

---

## Get subscription usage

```
GET /admin/usage/:tenantId
```

---

## Generate API Key

```
POST /admin/credential/:tenantId
```

Returns

```json
{
    "apiKey": "doc_live_xxxxxxxxxxxxxxxxx"
}
```

---

## Rotate API Key

```
POST /admin/credential/:credentialId/rotate
```

---

## Revoke API Key

```
DELETE /admin/credential/:credentialId
```

---

# Security

- API Keys are never stored in plaintext.
- SHA-256 hashes are stored in the database.
- Only active API Keys can access document APIs.
- API Key rotation allows zero-downtime credential replacement.
- Revoked keys cannot be used again.

---

# Database Schema

The application contains four primary entities.

### Tenant

Represents an organization.

### Subscription

Tracks

- document limit
- documents used
- expiry date

### API Credential

Stores

- hashed API Key
- key prefix
- status
- last used timestamp

### Document

Stores submitted JSON payloads associated with a tenant.

---

# Design Decisions

- TypeORM is used as the ORM.
- Docker Compose orchestrates frontend, backend, and PostgreSQL.
- Pessimistic locking is used while updating subscription usage to prevent race conditions.
- Multiple API Keys per tenant are supported for seamless credential rotation.
- SHA-256 hashing protects API Keys at rest.

For more details, refer to **DESIGN.md**.

---

# Future Improvements

- JWT authentication for Admin users
- Request validation
- Automated unit and integration tests
- Role-based access control
- API rate limiting
- Audit logging
- CI/CD pipeline
- Monitoring and metrics

---

# Author

**Thrinath**

Backend Developer | Node.js | TypeScript | PostgreSQL | React