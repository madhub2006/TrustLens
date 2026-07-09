# API App Module

This directory contains the FastAPI application for TrustLens.

## Structure

- `main.py` - Application entry point with FastAPI setup and core routes
- `requirements.txt` - Production dependencies
- `requirements-dev.txt` - Development dependencies
- `pyproject.toml` - Python project configuration

## Setup

```bash
pip install -r requirements-dev.txt
python -m uvicorn main:app --reload
```

## Health Check

```bash
curl http://localhost:8000/health
```
