# Live Session Video System

A full-stack web application for creating and managing live video sessions with real-time participant tracking. Built with React, Node.js, Express, and MongoDB.

## Screenshots

### Start Screen
![Start Screen](./frontend/public/screenshots/startScreen.png)

### Video Player - Admin View
![Admin Video Player](./frontend/public/screenshots/AdminView.png)

### Video Player - Student View
![Student Video Player](./frontend/public/screenshots/student.png)

---

## Features

### Admin Features
- Create new video sessions
- Generate unique shareable session links
- Full video player controls
- End active sessions
- Track participant count

### Student Features
- Join sessions via unique URL
- Full video player controls
- Real-time session access

### Video Controls
- Play/Pause
- Volume control with mute
- Seekable progress bar
- Time display (current/total)
- Fullscreen mode
- Settings (quality, playback speed)

---

## Technology Stack

### Frontend
- React 18
- Tailwind CSS
- Lucide React (icons)
- Vite (build tool)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose ODM
- CORS
- UUID

---

## Prerequisites

Before installation, ensure you have:

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager
- Git

---

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd live-session-app
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
touch .env
```

Add the following to `.env`:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/live_sessions_db
FRONTEND_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install
```

### 4. Database Setup

#### Option A: Local MongoDB

```bash
# Start MongoDB service
# Windows: Start MongoDB service from Services
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Create account at mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update MONGODB_URI in .env:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/live_sessions_db
```

---

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
==================================================
Server is running on port 5000
API Base URL: http://localhost:5000
MongoDB Connected Successfully
CORS enabled for origins: [...]
==================================================
```

### Start Frontend Application

```bash
cd frontend
npm run dev
```

Expected output:
```
VITE ready in XXX ms
Local: http://localhost:5173/
```

### Access the Application

Open your browser and navigate to: `http://localhost:5173`

---

## Project Structure

### Backend Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   ├── models/
│   │   └── LiveSession.js        # Session schema
│   ├── controllers/
│   │   └── sessionController.js  # Business logic
│   ├── routes/
│   │   └── sessionRoutes.js      # API routes
│   ├── middleware/
│   │   ├── errorHandler.js       # Error handling
│   │   └── cors.js               # CORS config
│   └── utils/
│       └── generateId.js         # Helper functions
├── server.js                      # Entry point
├── package.json
└── .env
```

### Frontend Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── StartScreen.jsx
│   │   ├── LoadingScreen.jsx
│   │   ├── SessionHeader.jsx
│   │   ├── VideoPlayer.jsx
│   │   ├── VideoControls.jsx
│   │   └── VideoSettings.jsx
│   ├── hooks/
│   │   ├── useSession.js
│   │   └── useVideoControls.js
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── helpers.js
│   └── App.jsx
├── package.json
└── vite.config.js
```

---

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /sessions/create | Create new session |
| GET | /sessions/:unique_id | Get session details |
| POST | /sessions/:unique_id/join | Join session as student |
| GET | /sessions | Get all active sessions |
| PATCH | /sessions/:unique_id/end | End session |
| DELETE | /sessions/:unique_id | Delete session |
| GET | /sessions/:unique_id/stats | Get session statistics |
| GET | /health | Health check |

---

## Database Schema

### Collection: live_sessions

```javascript
{
  _id: ObjectId,
  type: String,              // "admin" or "student"
  unique_id: String,         // Unique session identifier
  userurl: String,           // Session access URL
  created_at: Date,          // Creation timestamp
  is_active: Boolean,        // Session status
  participants: [{
    user_type: String,       // "admin" or "student"
    joined_at: Date          // Join timestamp
  }]
}
```

---

## Usage Guide

### Creating a Session (Admin)

1. Open the application in your browser
2. Click the "START SESSION" button
3. The session URL will be automatically copied to clipboard
4. Share the URL with students

### Joining a Session (Student)

1. Receive session URL from admin
2. Open the URL in your browser
3. Video player will load automatically
4. Use video controls to play/pause/seek

### Ending a Session

1. Admin clicks "End Session" button
2. Confirm the action
3. Session is marked as inactive in database

---

## Troubleshooting

### Backend won't start

- Check if MongoDB is running
- Verify .env file exists with correct values
- Check if port 5000 is available
- Review MongoDB connection string

### Frontend can't connect to backend

- Ensure backend is running on port 5000
- Check CORS settings in middleware/cors.js
- Verify API_BASE_URL in frontend services/api.js
- Clear browser cache and reload

### MongoDB connection errors

- For local MongoDB: Check if service is running
- For MongoDB Atlas: Verify connection string and network access
- Check firewall settings
- Ensure correct database name in MONGODB_URI

### CORS errors

- Update allowed origins in middleware/cors.js
- Restart backend server after changes
- Check frontend port matches allowed origins
- Verify credentials and headers in CORS config

### Video not playing

- Check video source URL is accessible
- Verify browser supports HTML5 video
- Check browser console for errors
- Try a different video source URL

---

## Testing

### Test Backend API

```bash
# Health check
curl http://localhost:5000/api/health

# Create session
curl -X POST http://localhost:5000/api/sessions/create \
  -H "Content-Type: application/json" \
  -d '{"baseUrl": "http://localhost:5173"}'
```

### Test Frontend

1. Open http://localhost:5173
2. Click "START SESSION"
3. Copy the generated student URL
4. Open student URL in new browser tab/window
5. Verify both admin and student can control video

---

## Environment Variables

### Backend (.env)

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/live_sessions_db
FRONTEND_URL=http://localhost:5173
SESSION_EXPIRY_HOURS=24
```

### Frontend

No environment variables required for development.

For production, update API_BASE_URL in src/services/api.js

---

## Dependencies

### Backend Dependencies

```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.0",
  "cors": "^2.8.5",
  "uuid": "^9.0.1",
  "dotenv": "^16.3.1"
}
```

### Frontend Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "lucide-react": "latest",
  "tailwindcss": "^3.3.0"
}
```
