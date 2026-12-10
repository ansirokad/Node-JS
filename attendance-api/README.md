# 👩‍💻 Employee Attendance Management API

## 📌 About Project

The Employee Attendance Management API is a backend application developed using Node.js, Express.js, and MongoDB. It helps manage faculty details, user login, and employee attendance.

Faculty can log in securely and view only their own attendance records using JWT authentication.

## 🛠️ Technologies Used

- 🟢 Node.js
- ⚡ Express.js
- 🍃 MongoDB Atlas
- 🗄️ Mongoose
- 🔐 JWT (JSON Web Token)
- 🔒 bcryptjs
- ⚙️ dotenv
- 📮 Postman

## 📁 Project Structure

```text
attendance-api/
│
├── models/
│   ├── Faculty.js
│   └── Attendance.js
│
├── middleware/
│   └── auth.js
│
├── Screenshots/
│   ├── faculty.png
│   ├── attendance.png
│   ├── add_faculty.png
│   ├── faculty_login.png
│   ├── mark_attendance.png
│   ├── get_attendance.png
│   └── today_attendance.png
│
├── .env
├── server.js
├── package.json
└── README.md
```

## ✨ Features

- ➕ Add Faculty
- 🔑 Faculty Login
- 🔒 Password Hashing using bcryptjs
- 🛡️ JWT Token Authentication
- 📝 Mark Employee Attendance
- 📅 Get Today's Attendance
- 👤 Get Attendance by Logged-in Faculty Email
- ☁️ MongoDB Atlas Database Connection
- 🔐 Protected API Routes

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| 🟢 POST | `/addfaculty` | Add new faculty |
| 🟢 POST | `/login` | Faculty login |
| 🟢 POST | `/markattendance` | Mark attendance |
| 🔵 GET | `/todayattendance` | Get attendance by date |
| 🔵 GET | `/getattendance` | Get logged-in faculty's attendance |

## ⚙️ Installation

### 1. 📥 Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. 📂 Open Project Folder

```bash
cd attendance-api
```

### 3. 📦 Install Dependencies

```bash
npm install
```

### 4. 🚀 Run Project

Using nodemon:

```bash
npm run dev
```

## 🧪 API Testing

All APIs can be tested using Postman.

For protected routes, provide the JWT token in the Authorization section using Bearer Token.

## 🗄️ Database

MongoDB Atlas is used to store faculty and attendance information.

## 📸 Project Screenshots

### 1. 👩‍🏫 Faculty Collection

![Faculty Collection](./Screenshots/faculty.png)

### 2. 📋 Attendance Collection

![Attendance Collection](./Screenshots/attendance.png)

### 3. ➕ Add Faculty

![Add Faculty](./Screenshots/add_faculty.png)

### 4. 🔑 Faculty Login

![Faculty Login](./Screenshots/faculty_login.png)

### 5. 📝 Mark Attendance

![Mark Attendance](./Screenshots/mark_attendance.png)

### 6. 📊 Get Attendance

![Get Attendance](./Screenshots/get_attendance.png)

### 7. 📅 Today Attendance

![Today Attendance](./Screenshots/today_attendance.png)


