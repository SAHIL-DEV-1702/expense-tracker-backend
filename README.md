# 💰 DailyTrack — Expense Tracker

A simple and responsive **Full-Stack Expense Tracker** application built with **React.js, Node.js, Express.js, MongoDB, and Tailwind CSS**.

DailyTrack allows users to easily add and manage their expenses through a clean and user-friendly interface.

## 🚀 Live Demo

🌐 **Live Application:**
https://dailytrack-expenses.netlify.app/

## 📂 GitHub Repositories

**Frontend:**
https://github.com/SAHIL-DEV-1702/expense-tracker-frontend

**Backend:**
https://github.com/SAHIL-DEV-1702/expense-tracker-backend

---

## ✨ Features

* ➕ Add new expenses
* 🗑️ Delete expenses
* 📋 View added expenses
* 💰 Track expenses
* 🔄 REST API integration
* 📱 Responsive design
* 🎨 Modern UI with Tailwind CSS
* ⚡ Fast frontend development with Vite
* 🔗 React frontend connected with Node.js/Express backend
* 🗄️ Expense data stored in MongoDB

---

## 🛠️ Tech Stack

### Frontend

* **React.js** – Building the user interface
* **Vite** – Development and build tool
* **Tailwind CSS** – Styling and responsive design
* **HTML5** – Application structure
* **JavaScript (ES6+)** – Application logic

### Backend

* **Node.js** – Server-side JavaScript runtime
* **Express.js** – Backend framework
* **MongoDB** – Database
* **Mongoose** – MongoDB object modeling
* **REST API** – Frontend and backend communication

### Tools

* **Git**
* **GitHub**
* **Postman**
* **VS Code**
* **Netlify**

---
## 🔄 Application Flow

```text
User
  │
  ▼
React Frontend
  │
  │ Add / Delete Expense
  ▼
Express.js REST API
  │
  ▼
Controller
  │
  ▼
Mongoose Model
  │
  ▼
MongoDB
  │
  ▼
API Response
  │
  ▼
React UI
```

---

## 📁 Frontend Structure

```text
expense-tracker-frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

---

## 📁 Backend Structure

```text
expense-tracker-backend/
│
├── Controller/
│
├── Models/
│
├── Routes/
│
├── config/
│
├── app.js
├── package.json
├── package-lock.json
└── .gitignore
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js
* npm
* MongoDB
* Git

---

## 🖥️ Frontend Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SAHIL-DEV-1702/expense-tracker-frontend.git
```

### 2. Navigate to the Project

```bash
cd expense-tracker-frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

---

## ⚙️ Backend Setup

### 1. Clone the Backend Repository

```bash
git clone https://github.com/SAHIL-DEV-1702/expense-tracker-backend.git
```

### 2. Navigate to the Backend

```bash
cd expense-tracker-backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 5. Start the Backend

```bash
npm start
```

---

## 🔗 API Functionality

The backend provides REST API endpoints for managing expenses.

### Expense Operations

| Operation | Description       |
| --------- | ----------------- |
| `POST`    | Add a new expense |
| `GET`     | Retrieve expenses |
| `DELETE`  | Delete an expense |

The React frontend communicates with the Express.js backend through these APIs.

---

## 📱 Responsive Design

DailyTrack is designed to provide a smooth experience across different devices:

* 💻 Desktop
* 💻 Laptop
* 📱 Tablet
* 📱 Mobile

Tailwind CSS is used to create the responsive user interface.

---

## 📸 Screenshots

### Dashboard

```md
![Dashboard](./screenshots/dashboard.png)
```

### Add Expense

```md
![Add Expense](./screenshots/add-expense.png)
```

### Expense List

```md
![Expense List](./screenshots/expenses.png)
```

---

## 📚 What I Learned

Through this project, I gained practical experience in:

* Building reusable React components
* Managing React state
* Handling forms in React
* Connecting React with REST APIs
* Creating CRUD-based functionality
* Building APIs with Express.js
* Working with MongoDB and Mongoose
* Handling HTTP requests and responses
* Creating responsive interfaces with Tailwind CSS
* Connecting frontend and backend applications
* Deploying a React application using Netlify
* Using Git and GitHub for version control

---

## 🚀 Future Improvements

* 📊 Expense analytics and charts
* 📅 Monthly and yearly expense tracking
* 🔎 Search and filter expenses
* 📥 Export expenses to CSV/PDF
* 💰 Budget tracking
* 🌙 Dark mode
* 📈 Expense reports
* ☁️ Production backend deployment improvements

---

## 👨‍💻 Author

### Sahil Patil

**Frontend & Full-Stack Developer**

GitHub:
https://github.com/SAHIL-DEV-1702

---

## 📄 License

This project is licensed under the **MIT License**.

---

⭐ If you like this project, consider giving the repository a star!
