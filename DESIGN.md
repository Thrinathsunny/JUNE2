# Design Document

## Overview

DocFlow is a multi-tenant document management system where each tenant can securely submit documents using API Keys. The application provides an Admin Dashboard for managing tenants, API credentials, and subscription usage.

---

# Architecture

```
                 +------------------+
                 |   React Admin    |
                 +---------+--------+
                           |
                     REST APIs
                           |
                 +---------v--------+
                 | Express Backend  |
                 +---------+--------+
                           |
                     TypeORM ORM
                           |
                 +---------v--------+
                 | PostgreSQL DB    |
                 +------------------+
```

---

# Database Design

## Tenant

Represents an organization or customer.

Relationship:

- One Tenant
    - One Subscription
    - Many API Credentials
    - Many Documents

---

## Subscription

Stores:

- document limit
- documents used
- expiry date

---

## API Credential

Stores

- SHA-256 hashed API Key
- key prefix
- status
- last used timestamp

Only the hash is stored to improve security.

---

## Document

Stores submitted JSON payloads associated with a tenant.

---

# Authentication

Document APIs are protected using API Keys.

Workflow

1. Client sends API Key
2. Backend hashes the key
3. Hash is compared with the stored hash
4. Request proceeds only if the key is active

---

# API Key Rotation

Each tenant can own multiple credentials.

Rotation process:

1. New API Key generated
2. SHA-256 hash stored
3. Plaintext key returned once
4. Old key may later be revoked

This avoids downtime during key rotation.

---

# Concurrency

When creating a document:

- Subscription row is locked using a pessimistic write lock.
- Usage is validated.
- Document is saved.
- Usage count is incremented.
- Transaction is committed.

This prevents race conditions.

---

# Docker

The application is containerized using Docker Compose.

Containers

- Frontend
- Backend
- PostgreSQL

---

# Future Improvements

- JWT Authentication for Admin Users
- Automated Testing
- Request Validation
- Rate Limiting
- CI/CD Pipeline
- Monitoring & Metrics