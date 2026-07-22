<img width="1866" height="2267" alt="Screenshot 2026-07-22 120940" src="https://github.com/user-attachments/assets/76a33bdb-6e5e-41bf-a736-d484a740942d" />

# 🛡️ Audit Log Dashboard

A modern Full Stack Audit Log Monitoring Dashboard built using **React.js, Node.js, Express.js, and MongoDB Atlas**.

The application allows security engineers to upload, monitor, search, filter, sort, and investigate system audit logs efficiently through a responsive dashboard with server-side processing.

---

# 🌐 Live Demo

### Frontend (Vercel)

https://audit-log-dashboard-five.vercel.app/

### Backend API (Render)

https://audit-log-dashboard-81nh.onrender.com/

### GitHub Repository

https://github.com/IsravelTECH/audit-log-dashboard

---

# 📌 Project Overview

Security systems generate thousands of audit logs every day. Manually analyzing these logs is difficult and time-consuming.

This project provides a centralized dashboard where users can:

- Upload audit logs in bulk
- Store logs in MongoDB Atlas
- Search logs instantly
- Filter by Severity and Status
- Sort logs by Timestamp
- View summary statistics
- Visualize data using interactive charts
- Navigate large datasets using server-side pagination

The application follows a scalable client-server architecture and provides a clean, responsive user interface.

---

# ✨ Features

## Backend

- Bulk Upload API (Supports up to **10,000 logs**)
- MongoDB Atlas Integration
- RESTful API
- Server-side Search
- Server-side Filtering
- Server-side Sorting
- Server-side Pagination
- Input Validation
- Error Handling

---

## Frontend

- Professional Dashboard UI
- Responsive Design
- Material UI Components
- Upload JSON Logs
- Automatic Dashboard Refresh
- Search Logs
- Filter by Severity
- Filter by Status
- Server-side Pagination
- Rows Per Page Selection
- Statistics Cards
- Severity Distribution Chart
- Status Distribution Chart
- Dark / Light Theme
- Loading Indicators
- Success Notifications
- Error Alerts
- View Log Details

---

# 🏗️ Technology Stack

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

- MongoDB Atlas
- Mongoose

---

## Deployment

- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas

---

# 📂 Project Structure

```
audit-log-dashboard
│
├── backend
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   ├── theme
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── sample-data
│   └── 10000_logs.json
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

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/IsravelTECH/audit-log-dashboard.git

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

MONGODB_URI=your_mongodb_connection_string

CLIENT_URL=http://localhost:5173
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

Create a `.env` file

```env
VITE_API_URL=http://localhost:5000/api
```

Run frontend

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

### POST

```
/api/logs/upload
```

Uploads multiple audit log records.

Example Request

```json
[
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
]
```

---

## Get Logs

### GET

```
/api/logs
```

Supports

- Search
- Filtering
- Sorting
- Pagination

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

GET /api/logs?status=Resolved
```

---

## Sort

```
GET /api/logs?sort=timestamp&order=desc
```

---

## Example Response

```json
{
  "success": true,
  "logs": [],
  "pagination": {
    "currentPage": 1,
    "limit": 10,
    "totalLogs": 1000,
    "totalPages": 100
  }
}
```

---

# 📊 Dashboard Features

The dashboard includes

## Header

- Security Audit Monitoring
- Upload Logs Button
- Dark / Light Theme Toggle

---

## Statistics Cards

Displays

- Total Logs
- High Severity Logs
- Resolved Logs
- Open Logs

---

## Charts

Interactive Pie Charts

- Severity Distribution
- Status Distribution

---

## Filters

- Search
- Severity Filter
- Status Filter

---

## Audit Log Table

Displays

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
- View Details

---

## Pagination

- Server-side Pagination
- Rows Per Page
- Page Navigation

---

# 🏛️ Architecture

```
React.js (Vercel)

        │

      Axios

        │

        ▼

Node.js + Express (Render)

        │

    Mongoose

        │

        ▼

MongoDB Atlas
```

---

# 🛠 Technical Decisions

## React

Chosen for its component-based architecture, reusability, and efficient rendering.

---

## Express.js

Provides a lightweight REST API framework for handling audit log operations.

---

## MongoDB Atlas

MongoDB Atlas offers a scalable cloud database suitable for storing audit log documents efficiently.

---

## Server-side Pagination

Pagination is implemented on the backend to reduce network traffic and improve performance for large datasets.

---

## Server-side Search

Searching is handled within MongoDB queries, minimizing unnecessary data transfer.

---

## Server-side Filtering

Filtering is processed in MongoDB for better scalability and efficiency.

---

## Server-side Sorting

Sorting is handled directly by MongoDB using timestamps to ensure accurate ordering.

---

## Material UI

Material UI provides a clean, responsive, and professional interface.

---

## Recharts

Used for responsive data visualization with minimal configuration.

---

# 🚀 Performance

The application is optimized using:

- Server-side Pagination
- Server-side Search
- Server-side Filtering
- Server-side Sorting
- Efficient REST APIs
- Component-based React Architecture

---

# 🎨 UI Features

- Responsive Layout
- Professional Dashboard
- Dark Theme
- Light Theme
- Interactive Charts
- Upload Notifications
- Loading Spinner
- Empty State Handling
- Error Alerts
- Responsive Table

---

# 🔒 Error Handling

The application handles

- Invalid JSON Upload
- Empty Upload Requests
- Database Errors
- API Errors
- Network Failures
- Invalid Requests

Meaningful feedback is displayed using Material UI Alerts and Snackbars.

---

# 🧪 Testing

The following features were tested successfully

- Bulk Upload
- Search
- Filtering
- Sorting
- Pagination
- Dashboard Rendering
- Upload Notifications
- Responsive Layout
- Theme Switching
- API Responses

---

# 📈 Future Improvements

- JWT Authentication
- Role-Based Access Control
- Date Range Filtering
- Export Logs to CSV
- Export Logs to PDF
- Real-time Log Monitoring
- WebSocket Integration
- Advanced Dashboard Analytics
- User Activity Tracking

---

# ✅ Assignment Checklist

| Requirement | Status |
|-------------|--------|
| Bulk Upload API (10,000 Logs) | ✅ |
| React Dashboard | ✅ |
| MongoDB Storage | ✅ |
| Server-side Search | ✅ |
| Server-side Filtering | ✅ |
| Server-side Sorting | ✅ |
| Server-side Pagination | ✅ |
| Responsive UI | ✅ |
| GitHub Repository | ✅ |
| Deployment | ✅ |
| README Documentation | ✅ |

---

# 📸 Screenshots

You can add screenshots here for:

- Dashboard
- Upload Dialog
- Charts
- Dark Mode
- Search & Filter

---

# 👨‍💻 Author

## Isravel S

**Full Stack Developer**

GitHub

https://github.com/IsravelTECH

LinkedIn

https://www.linkedin.com/in/isravel-s-3a74712a2/

Email

israveltech@gmail.com

---

# 📄 License

This project was developed as part of the **Gidy Associate Software Engineer Technical Assessment**.

It is intended for educational and demonstration purposes.

---

# 🙏 Acknowledgement

Thank you for reviewing this project.

Feedback and suggestions are always appreciated.

Feedback and suggestions are always welcome.
