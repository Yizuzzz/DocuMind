![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?logo=nestjs)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma)

# DocuMind

AI-powered SaaS platform for conversational document intelligence.

> 🚧 Currently in active development

DocuMind is an AI-powered SaaS platform for document ingestion, semantic search, and conversational retrieval using Retrieval-Augmented Generation (RAG).

The platform allows users to upload documents, process them into embeddings, perform semantic search, and interact with their data through conversational AI.

---

# 🚀 Features

## Current Features

- Dockerized full-stack architecture
- NestJS backend
- Next.js frontend
- PostgreSQL database with Prisma ORM
- Redis integration
- Prisma migrations
- pgAdmin integration
- Modular backend architecture

## Planned Features

- Authentication with Supabase Auth
- Multi-tenant SaaS architecture
- Document upload and storage
- RAG pipeline
- Semantic search
- Hybrid conversational memory system
- Stripe subscriptions
- Background processing
- Observability and monitoring

---

# 🏗️ Architecture

```text
             ┌──────────────────┐
             │   Next.js App    │
             └────────┬─────────┘
                      ↓
             ┌──────────────────┐
             │   NestJS API     │
             └────────┬─────────┘
                      ↓
      ┌───────────────┴───────────────┐
      ↓                               ↓
┌──────────────┐              ┌──────────────┐
│ PostgreSQL   │              │ Redis Cache  │
│ Prisma ORM   │              │ / Queues     │
└──────────────┘              └──────────────┘
```

---

# 🧠 Planned AI Pipeline

```text
Upload Document
      ↓
Text Extraction
      ↓
Chunking
      ↓
Embeddings Generation
      ↓
Vector Storage
      ↓
Semantic Retrieval
      ↓
LLM Response Generation
```

---

# 🛠️ Tech Stack

## Frontend

- Next.js
- TypeScript
- TailwindCSS

## Backend

- NestJS
- Prisma ORM
- PostgreSQL
- Redis

## DevOps

- Docker
- Docker Compose

## AI / RAG

- OpenAI API
- pgvector
- Custom RAG pipeline architecture

---

# 📁 Project Structure

```text
documind/
├── backend/
├── frontend/
├── docker-compose.yml
├── README.md
```

---

# ⚙️ Environment Variables

## Backend

Create:

```bash
backend/.env
```

Using:

```bash
backend/.env.example
```

## Frontend

Create:

```bash
frontend/.env
```

Using:

```bash
frontend/.env.example
```

---

# 🐳 Running the Project

## Start all services

```bash
docker compose up --build
```

---

# 🌐 Services

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:3001/api |
| pgAdmin | http://localhost:5050 |

---

# 📌 Current Status

Phase 1 completed:

- Infrastructure setup
- Docker environment
- PostgreSQL + Prisma integration
- Redis integration
- Full-stack communication

Next phase:

- Authentication & multi-tenant architecture

---

# 🛣️ Roadmap

- [x] Infrastructure setup
- [x] Dockerized environment
- [x] PostgreSQL + Prisma integration
- [x] Redis integration
- [ ] Authentication system
- [ ] Multi-tenant architecture
- [ ] Document ingestion pipeline
- [ ] Embeddings generation
- [ ] Vector search
- [ ] Conversational RAG
- [ ] Stripe subscriptions
- [ ] Production deployment

---

# 🎯 Goals

- Build scalable AI SaaS architecture
- Implement production-ready RAG pipelines
- Explore conversational memory systems
- Apply modern DevOps practices
- Design modular backend services

---

# 📄 License

MIT