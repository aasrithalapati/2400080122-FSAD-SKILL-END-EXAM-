# FSAD End Exam Project

This repository contains a Spring Boot backend and a static frontend UI.

## Backend

- Package: `com.klef.fsad.exam`
- Entity: `Project`
- REST endpoints:
  - `POST /api/projects` — create a project
  - `GET /api/projects/{id}` — retrieve a project by ID

### Run backend

1. Create the MySQL database `fsadendexam`.
2. Update `src/main/resources/application.properties` with the correct MySQL credentials.
3. Run:

```bash
mvn spring-boot:run
```

The backend runs on `http://localhost:8080`.

## Frontend

Open `frontend/index.html` in a browser, or run a local static server:

```bash
cd frontend
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The frontend calls the backend at `http://localhost:8080/api/projects`.
