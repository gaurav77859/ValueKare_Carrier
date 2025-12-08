# ValueKare API

Basic API documentation

Base path: `/api/v1`

Health
- `GET /api/v1/health` — returns 200 and API status

Public endpoints (examples)
- `GET /api/v1/public/home`
- `GET /api/v1/public/about`
- `GET /api/v1/public/services`
- `POST /api/v1/public/applications` — job application (multipart/form-data)
- `POST /api/v1/public/contact/submit`

Auth
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me` (requires bearer token)

Admin (protected)
- `GET /api/v1/admin/blogs` (requires admin role)

Notes
- The server expects environment variables set (see `.env.example`).
- For production, build TypeScript to `dist/` and run `node dist/app.js` from the backend folder.
