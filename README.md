

# 🛡️ API Sentinel
### Intelligent API Failure Detection & Reliability Analytics Platform

API Sentinel is a MERN stack application designed to monitor APIs, detect failures, track performance, and provide reliability insights through a centralized dashboard.

It helps developers keep track of API health, identify failures, analyze monitoring history, and manage incidents efficiently.

## 🚀 Features

- **API Monitoring:** Register and monitor multiple APIs from one dashboard.
- **Health Checks:** Check API availability and current health status.
- **Failure Detection:** Identify API failures and unhealthy responses.
- **Incident Management:** Track incidents generated during API failures and monitor their resolution.
- **API History:** Maintain historical records of API monitoring checks.
- **Reliability Analytics:** Visualize API health and monitoring information through dashboard analytics.
- **Centralized Dashboard:** View monitored APIs, incidents, history, and analytics in one place.

## 🧰 Tech Stack

| Category | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Communication | REST API |
| Styling | CSS |
| Version Control | Git & GitHub |

## 🏗️ Project Structure

```text
API-Sentinel/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/patiltrupti29/API-Sentinel.git
cd API-Sentinel
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and configure your MongoDB connection string and server settings according to the backend configuration.

Start the backend:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Setup Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

Open the frontend URL in your browser to access API Sentinel.

## 🔄 Application Workflow

1. Register an API for monitoring.
2. API Sentinel performs health checks against the configured endpoint.
3. The application records monitoring results and API status.
4. Failed checks can generate incidents.
5. Monitoring history is maintained for analysis.
6. The dashboard presents API health, incidents, history, and reliability insights.

## 🤖 AI Development Experience – Code0

During the development of API Sentinel, Code0 was used as an AI-assisted development tool to support debugging and problem-solving. It helped in understanding errors, analyzing possible causes, and identifying appropriate fixes during frontend and backend development.

### Specific Tasks Performed Using Code0

1. **Frontend Error Debugging:** Used Code0 to understand and troubleshoot errors encountered in the React frontend during development.

2. **Backend Error Analysis:** Used Code0 to analyze errors occurring in the Node.js and Express.js backend and understand their possible causes.

3. **Understanding Backend Issues:** Used AI-assisted explanations to understand backend errors and their impact on application functionality.

4. **Troubleshooting and Fixes:** Used Code0 guidance to identify and apply appropriate fixes to frontend and backend issues.

### Learning Experience

Working with Code0 provided practical experience in AI-assisted debugging, error analysis, and troubleshooting. It also helped improve my understanding of frontend-backend interactions and the importance of systematic problem-solving during full-stack application development.

## 🎯 Project Objective

The objective of API Sentinel is to simplify API reliability monitoring by providing a centralized platform for tracking API availability, identifying failures, maintaining incident records, and understanding monitoring trends.

## 👩‍💻 Developer

**Trupti Patil**

B.E. Artificial Intelligence & Data Science

GitHub: [patiltrupti29](https://github.com/patiltrupti29)

---

*API Sentinel — Monitor. Detect. Analyze. Improve API Reliability.*
