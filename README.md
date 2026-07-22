<img width="1866" height="2267" alt="Screenshot 2026-07-22 120940" src="https://github.com/user-attachments/assets/76a33bdb-6e5e-41bf-a736-d484a740942d" />


# 🛡️ Audit Log Dashboard

A full-stack web application built using **React, Node.js, Express, and MongoDB** that enables security engineers to upload, monitor, search, and investigate system audit logs efficiently.

The application supports bulk log uploads, server-side filtering, searching, sorting, pagination, and an interactive dashboard with charts and statistics to simplify audit log analysis.

---

# 📌 Project Overview

Security teams generate thousands of audit logs every day. Manually investigating these logs is difficult and time-consuming.

The **Audit Log Dashboard** provides a centralized interface to:

- Upload audit logs in bulk
- Store logs in MongoDB
- Search logs instantly
- Filter by severity and status
- Sort logs by timestamp
- View statistics
- Visualize log distribution using charts
- Navigate large datasets using server-side pagination

The project follows a modern client-server architecture with a responsive and professional user interface.

---

# 🚀 Features

## Backend Features

- Bulk Upload API
- Store logs in MongoDB
- RESTful API architecture
- Server-side Search
- Server-side Filtering
- Server-side Sorting
- Server-side Pagination
- Error Handling
- JSON Validation

---

## Frontend Features

- Professional Dashboard UI
- Responsive Design
- Material UI Components
- Upload JSON Logs
- Automatic Dashboard Refresh after Upload
- Search Logs
- Filter by Severity
- Filter by Status
- Pagination
- Rows Per Page Selection
- Statistics Cards
- Severity Distribution Chart
- Status Distribution Chart
- Dark / Light Theme
- Loading Spinner
- Empty State Handling
- Error Alerts
- Success Notifications

---

# 🏗️ Tech Stack

## Frontend

- React.js
- Material UI
- Axios
- Recharts

---

## Backend

- Node.js
- Express.js

---

## Database

- MongoDB
- Mongoose

---

# 📂 Project Structure

```
audit-log-dashboard
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── config
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── api
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── README.md
└── .gitignore
```

---

# 📊 Audit Log Data Structure

Each audit log contains the following fields.

```json
{
  "actor": "priya.nair@company.com",
  "role": "admin",
  "action": "DELETE_USER",
  "resource": "/api/users/334",
  "resourceType": "USER",
  "ipAddress": "192.168.1.45",
  "region": "ap-south-1",
  "severity": "HIGH",
  "status": "Unresolved",
  "timestamp": "2025-06-14T08:32:11Z"
}
```

---

# ⚙️ Installation Guide

## Clone Repository

```bash
git clone https://github.com/yourusername/audit-log-dashboard.git
```

```bash
cd audit-log-dashboard
```

---

# Backend Setup

Navigate to backend

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend

```bash
npm run dev
```

Backend runs at

```
http://localhost:5000
```

---

# Frontend Setup

Navigate to frontend

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Start frontend

```bash
npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# 📡 API Endpoints

## Upload Logs

**POST**

```
/api/logs/upload
```

Uploads multiple audit logs.

---

## Get Logs

**GET**

```
/api/logs
```

Supports

- Pagination
- Search
- Filtering
- Sorting

Example

```
GET /api/logs?page=1&limit=10
```

---

## Search

```
GET /api/logs?search=admin
```

---

## Filter

```
GET /api/logs?severity=HIGH
```

```
GET /api/logs?status=Resolved
```

---

## Sort

```
GET /api/logs?sort=timestamp&order=desc
```

---

# 🔍 Dashboard Features

The dashboard includes:

### Dashboard Header

- Security Audit Monitoring
- Upload Logs Button
- Dark / Light Theme Toggle

---

### Statistics Cards

Displays

- Total Logs
- High Severity Logs
- Resolved Logs
- Open Logs

---

### Interactive Charts

Two pie charts are provided

- Severity Distribution
- Status Distribution

---

### Filters

Users can

- Search logs
- Filter by severity
- Filter by status

---

### Log Table

Displays all audit logs including

- Actor
- Role
- Action
- Resource
- Resource Type
- IP Address
- Region
- Severity
- Status
- Timestamp

---

### Pagination

Server-side pagination includes

- Page Navigation
- Rows Per Page Selection

---

# 🛠 Technical Decisions

Several architectural decisions were made while developing this project.

## React

React was chosen because it enables reusable components, efficient rendering, and a scalable frontend architecture.

---

## Express.js

Express provides a lightweight and fast REST API framework suitable for handling audit log operations.

---

## MongoDB

MongoDB stores audit logs as documents, making it ideal for flexible log structures and handling large datasets efficiently.

---

## Server-side Pagination

Pagination is implemented on the backend to improve performance when working with thousands of audit log records.

Instead of sending every record to the client, only the required page is fetched.

---

## Server-side Search

Searching is performed on the server to minimize data transfer and improve performance.

---

## Server-side Filtering

Filtering by severity and status is processed within MongoDB queries instead of the client.

---

## Server-side Sorting

Sorting is handled by MongoDB using timestamps, ensuring accurate ordering even with large datasets.

---

## Material UI

Material UI provides a professional and responsive interface while reducing development time.

---

## Recharts

Recharts was selected for creating responsive pie charts with minimal configuration.

---

# 📈 Performance

The application is designed to efficiently handle thousands of audit logs.

Implemented optimizations include:

- Server-side Pagination
- Indexed MongoDB Queries
- Lightweight REST APIs
- Efficient React Rendering
- Component-based Architecture

---

# 🌙 UI Features

- Responsive Layout
- Dark Theme
- Light Theme
- Professional Dashboard
- Interactive Charts
- Upload Notifications
- Loading Indicators
- Error Handling
- Hover Effects
- Modern Material Design

---

# 🔒 Error Handling

The application handles

- Invalid JSON Upload
- Empty File Upload
- Database Errors
- Network Errors
- API Failures
- Invalid Requests

Users receive meaningful error messages through Material UI alerts.

---

# 📦 Future Improvements

Potential enhancements include

- JWT Authentication
- Role-based Access Control
- Export Logs to CSV
- Export Logs to PDF
- Log Detail Modal
- Date Range Filters
- Real-time Log Monitoring using WebSockets
- Dashboard Analytics
- Audit History
- User Activity Tracking

---

# 🧪 Testing

The application has been tested for

- Bulk Upload
- Search
- Filtering
- Sorting
- Pagination
- Dashboard Rendering
- Upload Notifications
- Responsive Layout
- Theme Switching

---

# 🌐 Deployment

## Frontend

Deploy using

- Vercel

---

## Backend

Deploy using

- Render

---

# 👨‍💻 Author

**Isravel S**

Full Stack Developer

GitHub:
https://github.com/IsravelTECH

LinkedIn:
https://www.linkedin.com/in/isravel-s-3a74712a2/

Email:
israel210904@gmail.com

---

# 📄 License

This project was developed as part of a Full Stack Technical Assessment and is intended for educational and demonstration purposes.

---

# ⭐ Thank You

Thank you for reviewing this project.

Feedback and suggestions are always welcome.
