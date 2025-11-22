Tube Joint Designer

A professional desktop application for designing, managing, and visualizing tube joints in 3D.
Built with React, Three.js, Electron, Node.js, Express, and MongoDB, this application enables users to create, manipulate, and save complex tube structures with precision.

📘 Overview

Tube Joint Designer is a cross-platform desktop application designed for engineers, fabricators, and designers who need to create and manage tube-based assemblies.
The tool allows users to:

Add rectangular or square tubes

Rotate, drag, and adjust dimensions

Detect tube intersections

Highlight joint regions

Save designed assemblies to a database

Load, rename, duplicate, and delete saved projects

Auto-load most recent project

Package the entire solution as a desktop application (.exe)

This application was created as part of a technical assessment and demonstrates skills in full-stack development, 3D graphics, data persistence, and desktop app packaging.

🛠️ Key Features
🎨 3D Tube Designer

Add square or rectangular tubes

Update tube dimensions, rotation, and position

Live 3D preview using Three.js

Joint detection & highlighting

💾 Project Management

Save current design

Load existing projects

Rename projects

Duplicate (“Save As”)

Delete projects

Sorted list (newest first)

Auto-load last project on startup

🖥️ Desktop Application

Built using Electron

Generates a Windows installer (.exe)

Simple installation for end users

🌐 Backend API

CRUD operations for projects

Stored in MongoDB

REST endpoints built in Express.js

🏗️ Tech Stack
Frontend

React (Vite)

Three.js (3D rendering)

Custom UI components

CSS for layout and controls

Backend

Node.js

Express.js

MongoDB + Mongoose

REST API architecture

Desktop

Electron

Electron Builder (packaging)

📁 Folder Structure
Tube-Joint-Designer/
│
├── backend/                 # Express + MongoDB backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── index.js
│   └── package.json
│
├── renderer/                # React + Three.js frontend
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── electron/                # Electron main process
│   ├── main.js
│   └── preload.js
│
├── dist/                    # Auto-generated desktop build (after running build)
├── package.json             # Root project config (Electron + scripts)
└── README.md

⚙️ Installation & Setup
1. Clone the Repository
git clone <your-repo-url>
cd Tube-Joint-Designer

🔧 Backend Setup
Install dependencies:
cd backend
npm install

Configure environment:
copy .env.example .env


Edit .env:

PORT=4000
MONGO_URI=mongodb://localhost:27017/tubejoints

Start backend (development mode):
npm run dev


Backend will be available at:

http://localhost:4000

🎨 Frontend Setup

Open new terminal:

cd renderer
npm install
npm run dev


Frontend runs at:

http://localhost:5173

🖥️ Desktop App Setup

Go to root folder:

npm install
npm run dev


This runs Electron + frontend in development mode.

📦 Build Desktop App (.exe)

From root folder:

npm run build:web
npm run build:electron


Generated installer will be found in:

/dist/Tube-Joint-Designer Setup.exe


You can share this installer with end users or attach it in submission.

📡 API Endpoints
GET All Projects
GET /api/projects

GET Project by ID
GET /api/projects/:id

POST Create New Project
POST /api/projects

PUT Update Project
PUT /api/projects/:id

DELETE Remove Project
DELETE /api/projects/:id

🚀 Usage Instructions

Launch the desktop application

Add tubes from the sidebar

Edit tube angles, size, thickness

Observe joint intersections in real time

Save project

Manage projects through the Project Manager Modal

Auto-load restores your last design

Build and distribute EXE file if needed

📑 Purpose of This Project

This project was built as part of a company technical assignment, demonstrating:

3D modeling logic

MERN full-stack development

State management

Desktop app packaging

REST APIs

Practical UX/UI problem-solving

It’s designed to highlight strong engineering, design sense, and production-ready thinking.