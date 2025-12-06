# Team Task Manager API

## Features
- JWT authentication
- Task CRUD with Category relation
- Pagination / Search / Sorting
- Local file upload or AWS S3
- SQLite by default (switch to MySQL by editing src/config/database.js)

## Setup
1. Clone repo
2. cp .env.example .env and set values
3. npm install
4. npm start

## API
Base URL: http://localhost:4000

Auth:
- POST /api/auth/register
- POST /api/auth/login

Tasks (auth required header Authorization: Bearer <token>):
- POST /api/tasks (multipart/form-data; attachment file)
- GET /api/tasks?page=1&limit=10&search=&sort_by=createdAt&order=desc
- GET /api/tasks/:id
- PUT /api/tasks/:id (multipart/form-data optional file)
- DELETE /api/tasks/:id

Categories (auth required to create):
- POST /api/categories
- GET /api/categories

## Postman
Import postman_collection.json and set baseUrl environment variable.

## DB
Default: SQLite (database.sqlite). For MySQL, configure src/config/database.js and .env.

## Notes
- To enable S3, set USE_S3=true and AWS credentials in .env. Files will be uploaded to S3 instead of local uploads/.
