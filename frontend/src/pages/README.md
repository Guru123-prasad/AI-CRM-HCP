# AI CRM for Healthcare Professionals (HCP)

## Project Overview

This project is an AI-powered Customer Relationship Management (CRM) system for Healthcare Professionals (HCPs). It allows pharmaceutical sales representatives to manage doctor interactions, generate AI summaries, and receive AI follow-up recommendations.

## Technologies Used

### Frontend
- React
- Axios
- CSS

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- LangGraph
- LangChain
- Groq LLM

## Features

- Dashboard
- Log Interaction
- View History
- Delete Interaction
- AI Summary
- AI Follow-up Recommendation
- LangGraph Integration
- Groq AI Integration

## Installation

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

- GET /
- POST /save
- GET /history
- POST /summary
- POST /ai-followup
- DELETE /delete/{id}
- GET /dashboard

## AI Workflow

React → FastAPI → LangGraph → Groq LLM → AI Response

## Author

Guruprasad H S
