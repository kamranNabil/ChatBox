# ChatBox — Minimalist Full-Stack Messaging Application

<p align="left">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/Frontend-React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Bundler-Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7" /></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/Backend-Express_4-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express 4" /></a>
  <a href="https://www.mongodb.com/"><img src="https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" /></a>
</p>

A lightweight, full-stack messaging platform featuring a React 19 single-page client and an asynchronous Express/Mongoose REST API. Designed with a modular ES Module architecture, strict CORS controls, and automated reverse-chronological message ordering.

---

## ⚡ Features

* **Real-Time Data Refresh:** Automatically pulls incoming messages on mount and refreshes the timeline immediately after dispatching a new record.
* **Chronological Sorting:** Queries return messages sorted by creation timestamp (`createdAt: -1`) to prioritize recent interactions.
* **Modern ES Module Architecture:** Full native ECMAScript Module (`import`/`export`) support across both client and server codebases.
* **Strict Cross-Origin Isolation:** Server-side CORS configurations explicitly whitelist frontend origins (`http://localhost:5173`) for controlled API access.

---

## 🛠️ Tech Stack & Dependencies

### Frontend (`Client/`)
* **Framework:** React 19 (`^19.1.1`), React DOM
* **Build System & Dev Server:** Vite 7 (`^7.1.7`)
* **HTTP Client:** Axios (`^1.12.2`)
* **Linting:** ESLint 9

### Backend (`Server/`)
* **Runtime:** Node.js (ES Modules via `"type": "module"`)
* **Framework:** Express 4 (`^4.21.2`)
* **Database & ODM:** MongoDB via Mongoose 7 (`^7.8.7`)
* **Middleware:** CORS (`^2.8.5`)
* **Development Tooling:** Nodemon (`^3.1.10`), ts-node, TypeScript type definitions

---

## 📁 Repository Structure

```text
ChatBox/
├── Client/                         # Frontend client workspace
│   ├── src/
│   │   ├── components/
│   │   │   └── messageform.jsx     # Main input form & message list view
│   │   ├── App.css                 # Component styling & animations
│   │   ├── App.jsx                 # Top-level view wrapper
│   │   ├── index.css               # Global base styles
│   │   └── main.jsx                # React root mount entry point
│   ├── eslint.config.js            # ESLint flat configuration
│   ├── index.html                  # HTML5 template entry
│   ├── package.json
│   └── vite.config.js              # Vite build setup
│
├── Server/                         # REST API backend workspace
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js               # Database connection handler
│   │   ├── controllers/
│   │   │   └── messagecontroller.js# Request business logic (CRUD operations)
│   │   ├── models/
│   │   │   └── message.js          # Mongoose schema for message entities
│   │   ├── routes/
│   │   │   └── messageroutes.js    # API route handlers
│   │   └── index.js                # Express app initialization & server entry
│   └── package.json
│
└── .gitignore                      # Shared git ignore file
```

---

## 🗄️ Database Model

The database stores records under the `chatbox` collection using the following Mongoose schema:

```javascript
// Server/src/models/message.js
{
  text: { 
    type: String, 
    required: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
}
```

---

## 📡 API Specification

**Base URL:** `http://localhost:3001/api/messages`

| Method | Route | Description | Request Body | Response Status | Response Body |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | Fetch all messages (newest first) | *None* | `200 OK` | Array of message objects |
| `POST` | `/` | Create and store a new message | `{"text": "string"}` | `201 Created` | Newly created message object |

### Example Payload

**`POST /api/messages` Request:**
```json
{
  "text": "Hello, world!"
}
```

**`POST /api/messages` Response (`201 Created`):**
```json
{
  "_id": "671fb2c58ef493b8e76a911d",
  "text": "Hello, world!",
  "createdAt": "2026-09-03T15:16:20.000Z",
  "__v": 0
}
```

---

## ⚙️ Local Development Setup

### Prerequisites
* **Node.js:** v18+ installed
* **MongoDB:** Local instance running at `mongodb://127.0.0.1:27017` (or MongoDB Atlas connection)

---

### 1. Backend Setup

Open a terminal and navigate to the `Server` directory:

```bash
cd Server
npm install
```

Start the backend service in development mode:
```bash
npm run dev
```

> The API will start on **`http://localhost:3001`** with database connection logs outputted to stdout.

---

### 2. Frontend Setup

Open a second terminal window and navigate to the `Client` directory:

```bash
cd Client
npm install
```

Start the Vite development server:
```bash
npm run dev
```

> Open **`http://localhost:5173`** in your browser to interact with the application.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).