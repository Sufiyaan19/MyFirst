# TY23 Todo Frontend

This is the frontend for the TY23 Todo application built with Vite + React.

Environment:
- Create a `.env` file at project root with:

```
VITE_API_BASE=http://localhost:5000/api
```

Run locally:

```
npm install
npm run dev
```

Notes:
- This frontend expects the backend to expose auth endpoints under `/users` and tasks under `/tasks` relative to `VITE_API_BASE`.
- Token is stored in `localStorage` under key `ty23_token`.
