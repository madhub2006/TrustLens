# TrustLens System Architecture

Version: 1.0

Status: Draft

---

# High Level Architecture

                    User
                      │
                      ▼
      ┌─────────────────────────────┐
      │      Next.js Frontend       │
      └─────────────────────────────┘
                      │
               HTTPS / REST API
                      │
                      ▼
      ┌─────────────────────────────┐
      │      FastAPI Backend        │
      └─────────────────────────────┘
                      │
      ┌───────────────┼────────────────┐
      ▼               ▼                ▼

AI Engine PostgreSQL Redis Cache
│
▼
LLM + ML + Rule Engine
│
▼
Risk Score + Explanation

---

# Frontend

Framework

- Next.js 15
- React 19
- TypeScript

UI

- TailwindCSS
- Framer Motion
- ShadCN UI

Pages

Landing

Login

Dashboard

Scanner

History

Settings

Business Dashboard

---

# Backend

Framework

FastAPI

Responsibilities

Authentication

User Management

Scan Management

AI Processing

History

Analytics

API Gateway

---

# AI Engine

The AI Engine is responsible for analyzing user inputs.

Supported Inputs

- URL
- Text
- Screenshot

Future Inputs

- QR
- PDF
- Email
- APK

Pipeline

Input

↓

Preprocessing

↓

Feature Extraction

↓

Threat Detection

↓

Risk Scoring

↓

Explainability

↓

Recommendation

↓

Database

---

# Threat Detection Layers

Layer 1

Rule Engine

- Regex
- Blacklists
- URL Validation

Layer 2

Machine Learning

- Scam Classification
- Risk Prediction

Layer 3

LLM

- Explanation
- Recommendations
- User Friendly Responses

---

# Database

Primary

PostgreSQL

Stores

Users

Organizations

History

Threat Reports

Settings

---

# Cache

Redis

Stores

Sessions

Frequently Used Results

Rate Limits

Temporary AI Responses

---

# Authentication

Current

Google Login

Email Login

Future

Microsoft

GitHub

Enterprise SSO

---

# Storage

Local Storage (Development)

Future

AWS S3

Azure Blob Storage

---

# APIs

Frontend

↓

FastAPI

↓

AI Engine

↓

Database

↓

Response

---

# Deployment

Frontend

Vercel

Backend

Docker

Cloud VM

Database

PostgreSQL

Cache

Redis

---

# Security

HTTPS

JWT Authentication

Password Hashing

Rate Limiting

Input Validation

Audit Logs

---

# Scalability

Future Support

Microservices

Kubernetes

Message Queue

Load Balancer

Enterprise APIs

---

# Future Products

Browser Extension

Android App

Enterprise Dashboard

AI Assistant

All future products will reuse the same AI Engine.
