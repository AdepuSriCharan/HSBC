# Like System

A simple post and reaction application built with React, Express, and MongoDB.

## Features
- **Authentication**: JWT-based login and registration.
- **Posting**: Create posts with titles and content.
- **Reactions**: Multi-emoji reactions (one per user per post).
- **Backend Testing**: Integration tests for API verification.

## Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Docker](https://www.docker.com/) (for MongoDB)
- [npm](https://www.npmjs.com/)

## Initial Setup

### 1. Database (MongoDB)
Start a MongoDB instance using Docker:
```bash
docker run -d --name mongodb -p 27017:27017 mongo:latest
```
If you already have a container named `mongodb`, simply start it:
```bash
docker start mongodb
```

### 2. Environment Variables
#### Backend
Copy the example environment file and update as needed:
```bash
cp backend/.env.example backend/.env
```
Default configuration in `backend/.env.example`:
- `MONGODB_URI`: `mongodb://127.0.0.1:27017/like-system`
- `JWT_SECRET`: `change-me-in-production`
- `PORT`: `5000`

#### Frontend
Copy the example environment file:
```bash
cp frontend/.env.example frontend/.env
```
Default configuration in `frontend/.env.example`:
- `VITE_API_BASE_URL`: `http://localhost:5000`

### 3. Install Dependencies
Run in both `backend/` and `frontend/` directories:
```bash
npm install
```

## Running the Application

### Start the Backend
```bash
cd backend
npm run dev
```
The API will be available at `http://localhost:5000`.

### Start the Frontend
```bash
cd frontend
npm run dev
```
The frontend will be available at `http://localhost:5173`.

## Testing
To run the backend integration tests:
1. Ensure the backend server and MongoDB are running.
2. Run the following command in the `backend/` directory:
```bash
npm run test:integration
```

## UI & Design
The application uses a utilitarian dark theme designed for developers. Components are built with React and custom CSS.
