import pypandoc

readme = """# Nexora HR

Nexora HR is a full-stack Human Resources Management System for employee profiles, attendance, leave management, and HR administration.

## Current Status

### Implemented
- Employee authentication and JWT authorization
- Employee and HR roles
- Employee profile management
- Employee attendance: check-in, check-out, today, history
- Employee leave requests
- HR leave review, approval, and rejection
- HR employee-management backend
- Employee Active/Inactive status
- Supabase PostgreSQL integration

### In Progress
- HR Employee Management frontend
- HR Attendance Management
- Payroll Management

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- React Router
- CSS

### Backend
- Node.js
- Express.js
- PostgreSQL
- `pg`
- JWT
- Password hashing
- CORS
- dotenv

### Database
- Supabase PostgreSQL

## Project Structure

```text
nexora-hr/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── server.js
│   └── .env
├── frontend/
│   └── src/
├── database/
│   └── migrations/
│       ├── 001_create_users.sql
│       ├── 002_create_employees.sql
│       ├── 003_create_attendance.sql
│       ├── 004_create_leave_requests.sql
│       └── 005_add_employee_status.sql
└── README.md
