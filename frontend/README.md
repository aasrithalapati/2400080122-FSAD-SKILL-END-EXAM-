# Frontend Project

This is a static front-end for the FSAD end exam project.

## Files

- `index.html` — main UI for inserting and viewing projects
- `styles.css` — styles for the page
- `app.js` — front-end logic calling the Java backend API

## How to run

1. Start the backend server on `http://localhost:8080`.
2. Open `index.html` in a browser, or use a local HTTP server such as:

```bash
cd frontend
python -m http.server 8000
```

3. Visit `http://localhost:8000`.

The frontend sends requests to `http://localhost:8080/api/projects`.

## Notes

- The backend uses MySQL database `fsadendexam`.
- Update `src/main/resources/application.properties` for your MySQL username and password.
