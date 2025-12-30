# Backend - Student Feedback Tracker

This is the backend API for the Student Feedback Tracker application built with Node.js, Express, and MongoDB.

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

Or for development mode with auto-restart:

```bash
npm run dev
```

## Environment Variables

The `.env` file contains:

```
PORT=5000
MONGODB_URI=mongodb+srv://233606_db_user:UUZ9W5fr4uawx4pH@cluster0.sn7l5sb.mongodb.net/student_feedback?retryWrites=true&w=majority&appName=Cluster0
```

## API Routes

- `GET /api/feedback` - Get all feedback
- `POST /api/feedback` - Submit new feedback

## Dependencies

- express: Web framework
- mongoose: MongoDB ODM
- cors: Enable CORS
- dotenv: Environment variable management

## Development

The server runs on port 5000 by default. The API is accessible at `http://localhost:5000/api`
