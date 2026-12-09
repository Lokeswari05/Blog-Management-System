
# DevJournal - Blog Management System

## Project Overview

DevJournal is a full-stack Blog Management Application developed using React.js, Node.js, Express.js and MySQL.

The application allows users to create, view, edit and delete blog posts. It also supports image uploads and form validation.

## Features

- Create new blog posts
- View all published blogs
- View individual blog details
- Edit existing blog posts
- Delete blog posts
- Upload blog cover images
- Form validation
- Responsive user interface
- MySQL database integration
- REST API integration using Fetch API

## Technology Stack

### Frontend
- React.js
- React Router DOM
- JavaScript
- HTML
- CSS
- Fetch API
- Vite

### Backend
- Node.js
- Express.js
- Multer
- MySQL2
- REST APIs

### Database
- MySQL

## Project Structure

Blog/
|
|-- client/
|   |-- components/
|   |-- pages/
|   |-- services/
|   |-- src/
|   |   |-- assets/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |   |-- index.css
|   |-- package.json
|
|-- server/
|   |-- config/
|   |-- controller/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- uploads/
|   |-- server.js
|   |-- package.json
|   |-- .env.example
|
|-- Database/
|   |-- blog_db.sql
|
|-- README.md
|-- .gitignore

## Prerequisites

Install the following software:

- Node.js
- npm
- MySQL Server
- MySQL Workbench (optional)
- Git

## Installation and Setup

### 1. Clone the Repository

git clone https://github.com/Lokeswari05/Blog-Management-System.git

cd Blog

### 2. Database Setup

1. Open MySQL Workbench.
2. Open the Database/blog_db.sql file.
3. Execute the SQL script.
4. Verify that the blog_management database and blogs table are created.

### 3. Backend Setup

1. Open a terminal: cd server
2. Install dependencies: npm install
3. Create a .env file using .env.example.
4. Configure your MySQL credentials in the .env file.
5. Start the backend: npm start

Backend runs at:
http://localhost:5000

### 4. Frontend Setup

1. Open another terminal: cd client
2. Install dependencies: npm install
3. Start the React application: npm run dev

Frontend runs at:
http://localhost:5173

## API Endpoints

Base URL: http://localhost:5000/api/blog

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Get all blogs |
| GET | /:id | Get blog by ID |
| POST | / | Create a blog |
| PUT | /:id | Update a blog |
| DELETE | /:id | Delete a blog |

## Image Upload

- Multer handles image uploads.
- Supported formats: JPG, JPEG, PNG and WEBP.
- Maximum backend upload size: 5 MB.
- Uploaded images are stored in the server/uploads directory.

## Database

Database Name: blog_management

Table Name: blogs

Fields:
- id
- title
- description
- image
- publish_date
- created_at
- updated_at

## Running the Application

Start the backend and frontend in separate terminals.

Open http://localhost:5173 in your browser.


