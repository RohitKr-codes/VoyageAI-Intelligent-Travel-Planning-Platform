# VoyageAI – Intelligent Travel Planning Platform

A modern AI-powered travel planning platform that helps users generate personalized travel experiences through intelligent itinerary generation, budget estimation, hotel recommendations, trip customization, and travel preparation insights.

VoyageAI combines Artificial Intelligence, Full Stack Engineering, secure authentication, and user-centric design to simplify travel planning while delivering a scalable and production-ready experience.

---

## Overview

Planning a trip often requires researching destinations, estimating expenses, organizing activities, and managing travel logistics.

VoyageAI streamlines this entire process through an intelligent travel planning system that generates structured travel plans based on user preferences.

Users can create, manage, customize, and save travel itineraries while receiving budget insights and destination recommendations tailored to their interests.

---

## Features

### Intelligent Itinerary Generation

Generate detailed day-by-day travel plans using AI based on:

- Destination
- Trip Duration
- Budget Preference
- Personal Interests

Example Outputs:

- Sightseeing Recommendations
- Food Experiences
- Cultural Attractions
- Adventure Activities
- Shopping Destinations

---

### Smart Budget Estimation

Automatically generates estimated trip costs including:

- Accommodation
- Food
- Activities
- Transportation
- Total Trip Budget

Helping travelers plan realistically before booking.

---

### Hotel Recommendations

Provides destination-specific hotel suggestions based on:

- Budget Category
- Traveler Preferences
- Popular Recommendations

---

### Trip Management

Users can:

- Create Trips
- View Saved Trips
- Edit Activities
- Add Activities
- Remove Activities
- Regenerate Daily Plans
- Delete Trips

---

### Secure Authentication System

Implemented with:

- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- User Authorization
- Persistent Login Sessions

Each user only has access to their own travel data.

---

### Personalized Dashboard

The dashboard provides:

- Travel Statistics
- Saved Trips Overview
- Planning Insights
- Travel Widgets
- Personalized Experience

---

### Travel Readiness System

A custom feature designed to improve travel preparation.

The readiness engine evaluates travel parameters and helps users determine whether they are adequately prepared for their upcoming journey.

This feature was added to improve planning confidence and overall travel experience.

---

### Packing Checklist

Interactive travel checklist including:

- Essential Documents
- Electronics
- Travel Accessories
- Personal Items

Helping travelers avoid common packing mistakes.

---

### Hidden Gems Explorer

Discover lesser-known attractions and experiences beyond traditional tourist locations.

Designed to encourage more authentic and unique travel experiences.

---

## Technology Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- CSS3

### Backend

- Node.js
- Express.js

### Database

- SQLite

### Authentication

- JSON Web Tokens (JWT)
- bcryptjs

### AI Layer

- Google Gemini API

---

## System Architecture

```text
Frontend (React + Vite)
        │
        ▼
REST API Layer
(Node.js + Express)
        │
        ▼
Authentication Middleware
(JWT Authorization)
        │
        ▼
Business Logic Layer
(Controllers & Services)
        │
        ▼
SQLite Database
```

---

## Project Structure

```text
VoyageAI-Intelligent-Travel-Planning-Platform

├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   ├── server.js
│   └── travelplanner.db
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   ├── services
│   │   ├── styles
│   │   └── utils
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/RohitKr-codes/VoyageAI-Intelligent-Travel-Planning-Platform.git
```

---

### Backend Setup

```bash
cd backend

npm install

npm run dev
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000

JWT_SECRET=your_secret_key

GEMINI_API_KEY=your_gemini_api_key
```

---

## API Endpoints

### Authentication

```http
POST /api/auth/register

POST /api/auth/login

GET /api/auth/profile
```

---

### Trips

```http
POST /api/trips

GET /api/trips

GET /api/trips/:id

PUT /api/trips/:id/itinerary

DELETE /api/trips/:id
```

---

## Security Implementation

The platform includes:

- JWT-Based Authentication
- Password Encryption
- Protected API Routes
- User-Level Authorization
- Secure Data Isolation
- Input Validation
- Error Handling Middleware

---

## Engineering Decisions

### Why React?

React enables reusable UI components, efficient rendering, and maintainable frontend architecture.

### Why Express?

Express provides a lightweight and scalable backend suitable for REST API development.

### Why SQLite?

SQLite offers a lightweight database solution requiring no external setup while remaining sufficient for application-scale data storage.

### Why Gemini?

Gemini enables intelligent itinerary generation and recommendation capabilities through large language model integration.

---

## Custom Feature

### Travel Readiness Intelligence

Most travel planners focus only on itinerary creation.

VoyageAI goes beyond itinerary generation by introducing a Travel Readiness System that helps users assess their preparedness before a trip.

Benefits:

- Better planning confidence
- Reduced travel mistakes
- Improved trip organization
- Enhanced user experience

This feature demonstrates problem-solving ability and engineering judgment by addressing a real-world challenge often ignored by traditional travel planning applications.

---

## Future Enhancements

- Real-Time Flight Recommendations
- Weather Forecast Integration
- Interactive Maps
- Expense Tracking
- AI Travel Chat Assistant
- Collaborative Group Planning
- Multi-City Itinerary Generation
- Currency Conversion Tools
- Offline Travel Access

---

## Learning Outcomes

This project demonstrates:

- Full Stack Development
- REST API Design
- Authentication & Authorization
- Database Management
- AI Integration
- Component-Based Architecture
- State Management
- Secure Application Design
- User Experience Design
- Software Engineering Best Practices

---

## Author

**Rohit Kumar Rai**

Full Stack Developer • AI Enthusiast • Problem Solver

---

## License

This project was developed for educational, assessment, and portfolio purposes.
