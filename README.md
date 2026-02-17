# Full-Stack Assessment

## Apps
- `backend`: Node + Express API with JWT auth, MongoDB, and task CRUD.
- `frontend`: Next.js app with TailwindCSS UI and protected dashboard.

## Run Locally
### Backend
1. `cd backend`
2. Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`.
3. `npm install`
4. `npm run dev`

### Frontend
1. `cd frontend`
2. Copy `.env.local.example` to `.env.local` (set `NEXT_PUBLIC_API_URL`)
3. `npm install`
4. `npm run dev`

## API Docs
Import `backend/postman_collection.json` into Postman. Use variables:
- `baseUrl`: `http://localhost:5000`
- `token`: set after login
- `taskId`: any task id for update/delete

## Notes on Production Scaling
- Split frontend and backend into separate deploy targets with a shared CI/CD pipeline.
- Move secrets to a managed vault and rotate JWT secrets regularly.
- Add refresh tokens, token revocation, and rate limiting (e.g., Redis-backed).
- Use a centralized logging/monitoring stack and alerting for auth & CRUD endpoints.
- Add pagination and indexing for tasks, plus caching for profile reads.
- Introduce API versioning and contract testing for safer frontend-backend evolution.
