# Backend Architectures

This directory contains three different architectural implementations of the backend service.

## 1. Monolithic Architecture
**Location:** `architectures/monolithic`
**Description:** All code (API, Logic, Data) is contained within a single file (`main.py`). Simple and easy to understand for small projects.
**Run:**
```bash
cd architectures/monolithic
pip install -r requirements.txt
uvicorn main:app --reload --port 8002
```

## 2. Layered Architecture (Recommended)
**Location:** `architectures/layered`
**Description:** Code is organized into three layers: Presentation (API), Business Logic (Services), and Data Access (Repositories). This is the standard approach for scalable applications.
**Run:**
```bash
cd architectures/layered
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

## 3. Clean Architecture
**Location:** `architectures/clean`
**Description:** Follows the Dependency Rule. The core business logic (Domain/Use Cases) is independent of frameworks and drivers.
**Run:**
```bash
cd architectures/clean
pip install -r requirements.txt
uvicorn main:app --reload --port 8003
```
