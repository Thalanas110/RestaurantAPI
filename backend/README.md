# Restaurant Business REST API (Vanilla PHP MVC)

This backend is a **Vanilla PHP + MySQL (XAMPP) REST API** built with strict MVC structure, Composer autoloading, `.env` configuration, and stored procedures/routines for data access.

## Project Structure

```text
backend/
├── app/
│   ├── Config/
│   ├── Controllers/
│   ├── Core/
│   ├── Models/
│   └── Services/
├── database/
│   └── schema.sql
├── docs/
│   ├── api-documentation.md
│   └── database-schema.md
├── public/
│   └── index.php
├── routes/
│   └── api.php
├── .env.example
└── composer.json
```

## Requirements

- XAMPP with MySQL/MariaDB
- PHP 8.0+ (XAMPP path example: `E:\xampp\php\php.exe`)
- Composer

## Setup

1. Install dependencies:

```bash
cd backend
composer install
```

2. Create environment file:

```bash
copy .env.example .env
```

3. Import database schema and routines:
   - Open phpMyAdmin
   - Select or create DB `restaurant_api`
   - Import `backend/database/schema.sql`

4. Import seed data:
   - Import `backend/database/seed.sql`

5. Ensure `.env` DB values match your XAMPP MySQL credentials.

6. Serve the API:

```bash
cd backend
E:\xampp\php\php.exe -S localhost:8080 -t public
```

## Architecture Notes

- **MVC**: Controllers handle HTTP, Models call routines, Services hold orchestration/business logic.
- **No raw SQL in controllers/services**: data layer calls stored procedures via `CALL routineName(...)`.
- **Centralized DB routine execution**: `app/Core/Database.php`.
- **JSON REST responses** with consistent envelope:

```json
{
  "success": true,
  "message": "OK",
  "data": {}
}
```

## Documentation

- API docs: `docs/api-documentation.md`
- DB schema + routine map: `docs/database-schema.md`
- Full executable SQL schema: `database/schema.sql`
- Postman docs and import files: `docs/postman-test-cases.md`, `docs/postman/*.json`

## Admin Dashboard API

Protected admin endpoints are available under `/api/v1/admin/*`:

- Auth: login, logout, me
- Dashboard: summary, recent orders, recent reservations, recent contact messages

Default seeded admin after running schema:
Default seeded admin after running `seed.sql`:

- Email: `admin@restaurant.local`
- Password: `Admin@12345`
