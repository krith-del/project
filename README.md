# Snack Fund

A late-fine tracking and snack fund management system for office teams.

## Features

- Daily late marking with backdated entry support
- Automatic fine calculation per employee
- Weekly, monthly and historical reports
- Settlement tracking with inventory balance
- Analytics with leaderboard and yearly trends
- Automated email notifications via cron jobs
- Penalty change log
- CSV export for history and reports

## Email Notifications

| Email | Trigger | Recipient | Time |
|-------|---------|-----------|------|
| Late fine notification | Marked late and still late at EOD | Employee | 6 PM weekdays |
| Weekly stats report | End of week | Admin only | Monday 8 AM |
| Monthly personal summary | End of month | Each employee | 1st of month 8 AM |
| Late threshold warning | 3rd late in a month | That employee | Same day 6 PM |
| Punctuality appreciation | Zero lates whole month | That employee | Last day of month 6 PM |

## Prerequisites

- Node.js v18+
- PostgreSQL v14+
- npm
- Outlook (Office 365) or Gmail account with SMTP enabled

## Setup Instructions

### 1. Clone the repository
git clone <repo-url>
cd snack

### 2. Create the database
psql -U postgres
CREATE DATABASE snack_fund;
\q

### 3. Backend setup
cd backend
npm install
cp .env.example .env

Edit .env and fill in your values — see Environment Variables section below.

### 4. Run database migrations
cd backend
npm run db:migrate

### 5. Load existing data
psql -U postgres -d snack_fund -f snack_data.sql

### 6. Start the backend
npm run dev
API runs at http://localhost:5000

### 7. Frontend setup — open a new terminal
cd frontend
npm install
npm run dev
App runs at http://localhost:5173

### 8. First use
Go to http://localhost:5173 and log in with the admin credentials from the data dump.
Change your password from the Change Password page after logging in.

## Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Backend port, default 5000 |
| DB_NAME | PostgreSQL database name |
| DB_USER | PostgreSQL username |
| DB_PASS | PostgreSQL password |
| DB_HOST | Database host |
| DB_PORT | Database port |
| JWT_SECRET | Secret key for JWT tokens, use a long random string |
| SMTP_HOST | SMTP server — smtp.office365.com for Outlook, smtp.gmail.com for Gmail |
| SMTP_PORT | SMTP port, use 587 |
| SMTP_USER | Email address used to send emails |
| SMTP_PASS | Email password or app password |
| SMTP_FROM | Display email address for sent emails |
| ADMIN_EMAIL | Email address that receives weekly reports |

## SMTP Setup

### Outlook / Office 365
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
Use your regular Outlook password.
Note: Your IT admin may need to enable SMTP AUTH for your account by running:
Set-CASMailbox -Identity your_email@company.com -SmtpClientAuthenticationDisabled $false

### Gmail
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
Use a Gmail App Password, not your regular password.
Go to: Google Account → Security → 2-Step Verification → App Passwords → Generate

## Available Scripts

### Backend
- npm run dev — start with hot reload
- npm run db:migrate — run all migrations
- npm run db:migrate:undo — rollback all migrations

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express + Sequelize ORM
- Database: PostgreSQL
- Email: Nodemailer with node-cron scheduling