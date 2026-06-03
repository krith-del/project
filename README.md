<<<<<<< HEAD
# Snack Fund

Late-fine tracking and snack fund management system.

## Prerequisites
- Node.js v18+
- PostgreSQL v14+
- npm

## Setup

### 1. Clone the repo
git clone <repo-url>
cd Late_Comers_app

### 2. Create the database
psql -U postgres
CREATE DATABASE snack_fund;
\q

### 3. Backend setup
cd backend
npm install
cp .env.example .env
Edit .env with your database credentials and SMTP details

### 4. Run migrations
cd backend
npm run db:migrate

### 5. Load data
psql -U postgres -d snack_fund -f snack_data.sql

### 6. Start backend
npm run dev
API runs at http://localhost:5000

### 7. Frontend setup (new terminal)
cd ../frontend
npm install
npm run dev
App runs at http://localhost:5173

### 8. First use
Go to http://localhost:5173 — login with the existing admin credentials from the data.
=======
