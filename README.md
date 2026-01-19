# AI Project Management Tool

## 🚀 Overview
The **AI Project Management Tool** is a modern SaaS-style application designed to demonstrate full-stack development skills combined with AI integration. It features a clean, professional interface inspired by tools like Notion and Linear, offering real-time collaboration and AI-powered project insights.

## 🛠️ Technology Stack
- **Frontend**: React, TypeScript, TailwindCSS, Framer Motion
- **Backend**: Python, FastAPI, WebSockets
- **Database**: MongoDB (Motor/Beanie)
- **AI Integration**: OpenAI API (Simulated/Real integration)
- **Real-Time**: Native WebSockets for task updates and activity feeds

## 🏗️ Architecture
The project follows a modular client-server architecture:
- **Frontend**: A Single Page Application (SPA) built with React and Vite. It consumes the REST API and connects to WebSockets for real-time updates.
- **Backend**: A FastAPI server handling REST endpoints for authentication, projects, and tasks. It allows for asynchronous AI processing and manages WebSocket connections.
- **AI Service**: A dedicated service layer that interacts with the OpenAI API (or mocks it) to provide categorized suggestions and estimates based on project data.

## 📦 Project Structure
```
ai-project-management-tool/
├── frontend/         # React + TypeScript Client
├── backend/          # FastAPI Server
└── README.md         # Project Documentation
```

## ✨ Key Features
1.  **AI Analysis**: Generates task breakdowns, time estimates, and complexity scores for projects.
2.  **Real-Time Dashboard**: See live updates as team members (or simulators) modify tasks.
3.  **Modern UI/UX**: Dark mode by default, glassmorphism effects, and smooth animations.
4.  **Kanban Board**: Drag-and-drop task management.

## 🏃 Connectivity
This project is set up for local development.
- **Backend**: Runs on `http://localhost:8000`
- **Frontend**: Runs on `http://localhost:5173`

*Note: This project is a portfolio demonstration. Some AI responses may be mocked to ensure consistent demo behavior.*
