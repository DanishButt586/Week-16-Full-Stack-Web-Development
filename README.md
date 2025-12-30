# Student Feedback Tracker

A full-stack MERN (MongoDB, Express, React, Node.js) application that allows students to submit and view feedback comments. This application demonstrates professional coding practices, clean architecture, and modern web development patterns.

## 🎯 Features

- **Submit Feedback**: Students can submit their name and feedback message
- **View All Feedback**: Display all submitted feedback in an organized, visually appealing layout
- **Real-time Updates**: Feedback list updates automatically after submission
- **Input Validation**: Both client-side and server-side validation
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Professional UI**: Clean, modern interface with smooth animations

## 📋 Requirements Met

### Task 1: UI/UX Design – React Frontend ✅

- ✅ Form with two input fields (name, message)
- ✅ Submit button to send data
- ✅ Feedback messages displayed below the form
- ✅ Proper use of React hooks (useState, useEffect)
- ✅ Professional CSS styling with animations

### Task 2: Backend API – Node.js + Express ✅

- ✅ Express server setup
- ✅ POST route to receive new feedback
- ✅ GET route to return all feedback
- ✅ Middleware (express.json(), cors)
- ✅ Frontend-backend connection via axios

### Task 3: Database Integration – MongoDB ✅

- ✅ Mongoose schema/model for feedback
- ✅ Save submitted feedback into MongoDB
- ✅ Fetch data from MongoDB
- ✅ Display retrieved data in frontend
- ✅ Graceful error handling (try-catch blocks)

## 🚀 Technologies Used

### Frontend

- React 18.2.0
- Axios for API calls
- CSS3 with modern features
- React Hooks (useState, useEffect)

### Backend

- Node.js
- Express 4.18.2
- Mongoose 8.0.3
- CORS
- dotenv

### Database

- MongoDB Atlas

## 📁 Project Structure

```
student-feedback-tracker/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection configuration
│   ├── models/
│   │   └── Feedback.js          # Mongoose schema and model
│   ├── routes/
│   │   └── feedbackRoutes.js    # API routes (GET, POST)
│   ├── .env                     # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Express server entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── FeedbackForm.js      # Form component
│   │   │   ├── FeedbackForm.css     # Form styles
│   │   │   ├── FeedbackList.js      # List component
│   │   │   └── FeedbackList.css     # List styles
│   │   ├── services/
│   │   │   └── feedbackService.js   # API service layer
│   │   ├── App.js               # Main application component
│   │   ├── App.css              # Application styles
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (connection string provided)

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. The `.env` file is already configured with MongoDB Atlas connection string:

```
PORT=5000
MONGODB_URI=mongodb+srv://233606_db_user:UUZ9W5fr4uawx4pH@cluster0.sn7l5sb.mongodb.net/student_feedback?retryWrites=true&w=majority&appName=Cluster0
```

4. Start the backend server:

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the React development server:

```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🎮 Usage

1. **Start the Backend**: Run `npm start` in the backend directory
2. **Start the Frontend**: Run `npm start` in the frontend directory
3. **Open Browser**: Navigate to `http://localhost:3000`
4. **Submit Feedback**: Fill in your name and message, then click "Submit Feedback"
5. **View Feedback**: All submitted feedback appears below the form automatically

## 🔌 API Endpoints

### Base URL

```
http://localhost:5000/api
```

### Endpoints

#### Get All Feedback

```
GET /api/feedback
```

**Response:**

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "...",
      "name": "John Doe",
      "message": "Great class!",
      "createdAt": "2025-12-30T10:30:00.000Z",
      "updatedAt": "2025-12-30T10:30:00.000Z"
    }
  ]
}
```

#### Submit New Feedback

```
POST /api/feedback
Content-Type: application/json

{
  "name": "John Doe",
  "message": "This is my feedback"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Feedback submitted successfully",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "message": "This is my feedback",
    "createdAt": "2025-12-30T10:30:00.000Z"
  }
}
```

## ✨ Key Features Implementation

### 1. Professional Code Architecture

- **Separation of Concerns**: Models, routes, services, and components are properly organized
- **Reusable Components**: FeedbackForm and FeedbackList are standalone, reusable components
- **Service Layer**: API calls abstracted into FeedbackService for maintainability
- **Configuration Management**: Database config separated into its own module

### 2. Error Handling

- **Backend**: try-catch blocks in all async operations
- **Frontend**: Error states managed with useState
- **User Feedback**: Clear error messages displayed to users
- **Validation**: Input validation on both client and server

### 3. React Best Practices

- **Hooks**: useState for state management, useEffect for side effects
- **Component Composition**: Logical component breakdown
- **Props**: Proper data flow between components
- **Event Handling**: Clean event handler implementations

### 4. Professional UI/UX

- **Responsive Design**: Mobile-friendly layout
- **Loading States**: Spinner while fetching data
- **Empty States**: User-friendly message when no feedback exists
- **Animations**: Smooth transitions and hover effects
- **Form Feedback**: Real-time character count and validation messages

## 🔒 Security Features

- Environment variables for sensitive data
- Input validation and sanitization
- CORS configuration
- MongoDB injection protection via Mongoose
- Character limits on input fields

## 📝 Database Schema

```javascript
{
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 100
  },
  message: {
    type: String,
    required: true,
    minlength: 5,
    maxlength: 1000
  },
  createdAt: Date,
  updatedAt: Date
}
```

## 🚢 Deployment

### GitHub Deployment

1. Initialize git in the root directory:

```bash
git init
```

2. Add all files:

```bash
git add .
```

3. Commit:

```bash
git commit -m "Initial commit: Student Feedback Tracker MERN app"
```

4. Create a new repository on GitHub and push:

```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

### Production Deployment Options

- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, Render
- **Database**: MongoDB Atlas (already configured)

## 🧪 Testing the Application

1. **Smoke Test**: Verify both servers start without errors
2. **Form Validation**: Try submitting empty form, short inputs
3. **API Test**: Use Postman or curl to test endpoints
4. **UI Test**: Submit feedback and verify it appears in the list
5. **Error Handling**: Disconnect from internet and test error messages

## 📚 Learning Outcomes

This project demonstrates:

- Full-stack development with MERN stack
- RESTful API design
- State management in React
- MongoDB database operations
- Async/await and Promise handling
- Component-based architecture
- Professional code organization
- Error handling patterns
- Responsive web design

## 👨‍💻 Developer Notes

- All code includes comprehensive comments
- Functions are properly documented
- Naming conventions follow industry standards
- Code is formatted and readable
- Reusable patterns implemented throughout

## 📄 License

This project is for educational purposes.

## 🤝 Contributing

This is a university assignment project. For suggestions or improvements, feel free to open an issue.

---

**Developed with ❤️ using the MERN Stack**
