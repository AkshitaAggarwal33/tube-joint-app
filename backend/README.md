# Tube Joints - Backend

## Overview
Express + MongoDB backend for saving/loading tube-assembly projects.

## Setup (local)
1. Install dependencies:
   cd backend
   npm install

2. Copy .env.example -> .env and edit:
   cp .env.example .env
   (Edit MONGO_URI if needed)

3. Start the server (dev):
   npm run dev

Production:
   npm start

## API endpoints
GET  /api/projects            -> list all projects
GET  /api/projects/:id        -> get project by id
POST /api/projects            -> create new project
PUT  /api/projects/:id        -> update existing project
DELETE /api/projects/:id     -> delete project

Project JSON schema:
{
  "name": "My frame",
  "tubes": [ /* array of tube descriptors (see front-end descriptors) */ ],
  "meta": { "createdBy": "Akshita", "notes": "..." }
}

Important: run the backend before the frontend when testing locally.
