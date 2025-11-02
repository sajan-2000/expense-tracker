# EGC Expense Tracker (MERN Monorepo)

A full-stack Expense Tracker built with the MERN stack. Track income and expenses, filter by type/category/date range, and visualize spending by category.

## Tech Stack

- Backend: Node.js, Express, Mongoose, CORS, dotenv
- Frontend: React, Vite, Redux Toolkit, RTK Query, React Router, Tailwind CSS, shadcn-style UI, Chart.js

## Features

- CRUD for transactions (income/expense)
- Filtering by type, category, and date range
- Summary totals (income, expenses, balance)
- Category distribution chart (Doughnut)
- Scalable backend architecture (controllers/services/models)

## Project Structure

egc-expense-tracker/
├── backend/
├── frontend/
├── .gitignore
└── README.md

text

## Getting Started

### Prerequisites
- Node.js LTS (v16 or higher)
- MongoDB Atlas account or local MongoDB instance

### Clone Repository

git clone <your-repo-url> egc-expense-tracker
cd egc-expense-tracker

text

### Backend Setup

1. Navigate to the backend directory:
cd backend

text

2. Install dependencies:
npm install

text

3. Create environment file:
cp .env.example .env

text

4. Configure your MongoDB connection:
   - Open the `.env` file
   - Add your MongoDB connection string from MongoDB Atlas:
     ```
     MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
     ```
   - Replace `<username>`, `<password>`, `<cluster>`, and `<database>` with your actual MongoDB credentials

   **Getting your MongoDB URI:**
   - Log in to [MongoDB Atlas](https://cloud.mongodb.com/)
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string and update with your credentials

5. Start the backend server:
npm run dev

text
The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
cd ../frontend

text

2. Install dependencies:
npm install

text

3. Create environment file:
cp .env.example .env

text

4. Configure the API endpoint:
   - Open the `.env` file
   - Add the following line:
     ```
     VITE_API_BASE_URL=http://localhost:5000/api/v1
     ```

5. Start the frontend development server:
npm run dev

text
The app will run on `http://localhost:5173` (or another port if 5173 is busy)

## Environment Variables

### Backend (.env)
MONGO_URI=your_mongodb_connection_string_here
PORT=5000

text

### Frontend (.env)
VITE_API_BASE_URL=http://localhost:5000/api/v1

text

## Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Endpoints

Base URL: `http://localhost:5000/api/v1`
