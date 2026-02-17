# Backend API

## Setup
1. Copy `.env.example` to `.env` and update values.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the API:
   ```bash
   npm run dev
   ```

Base URL: `http://localhost:5000`

## Auth
### Register
`POST /api/auth/register`
```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "password": "password123"
}
```

### Login
`POST /api/auth/login`
```json
{
  "email": "ada@example.com",
  "password": "password123"
}
```

## Profile
### Get Profile
`GET /api/profile`
Header: `Authorization: Bearer <token>`

### Update Profile
`PUT /api/profile`
Header: `Authorization: Bearer <token>`
```json
{
  "name": "Ada Lovelace",
  "bio": "Building elegant systems."
}
```

## Tasks
Header for all task routes: `Authorization: Bearer <token>`

### List Tasks
`GET /api/tasks?search=design&status=completed`

### Create Task
`POST /api/tasks`
```json
{
  "title": "Design dashboard UI",
  "description": "Create layout and component plan",
  "completed": false
}
```

### Update Task
`PUT /api/tasks/:id`
```json
{
  "title": "Design dashboard UI",
  "completed": true
}
```

### Delete Task
`DELETE /api/tasks/:id`

## Notes
- JWT expires in 7 days.
- Passwords are hashed with bcrypt.
- Validation uses Zod and Mongoose schema rules.
