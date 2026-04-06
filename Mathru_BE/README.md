# Mathru - Midwife and Mother Care System

A comprehensive maternal and child healthcare management platform with role-based access for Admins, Doctors, Midwives, and Mothers.

---

## 📁 Backend (`/backend`)

### 🧰 Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt.js
- dotenv
- Nodemon (for development)

### 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ArunaAP/Mathru-BE.git
   cd Mathru-BE

2. Install dependencies
    ```bash
    npm install
    ```

3.Create .env file

- PORT=5000
- MONGO_URI=your-mongodb-uri
- JWT_SECRET=your-secret-key

4. Run the server
   ```bash
   npm run dev
   ```
The backend server will start at: 
  ```bash 
  http://localhost:5000
  ```


📂 **Project Structure**

```bash
backend/
├── config/             # database configurations
├── controllers/        # Route handler logic
├── models/             # MongoDB models (Users, Appointments, Mothers, Blogs, etc.)
├── routes/             # API route definitions
├── middleware/         # Authentication & authorization logic
└── index.js           # App entry point
```

### 🔐 Auth & Roles

- **Authentication**: JWT stored in `localStorage` (handled by frontend)
- **User Roles**: `admin`, `doctor`, `midwife`, `mother`

---

### 🚀 API Highlights

#### ✅ Auth

- `POST /api/auth/register` — Register a new user  
- `POST /api/auth/login` — Login and receive JWT

---

#### 👤 Users (Admin)

- `GET /api/users/recent` — Get recent user registrations  
- `GET /api/admin/stats` — Admin dashboard statistics

---

#### 👩‍🍼 Mothers

- `POST /api/mothers/` — Create a new mother (midwife only)  
- `GET /api/mothers/` — Get all mothers for the logged-in midwife  
- `GET /api/mothers/all` — Get all mothers (admin/doctor view)  
- `GET /api/mothers/me` — Get the logged-in mother's profile  
- `GET /api/mothers/:id` — Get a specific mother by ID

---

#### 📅 Appointments

- `POST /api/appointments/` — Request an appointment (mother)  
- `GET /api/appointments/mother` — Get all appointments for a mother  
- `GET /api/appointments/doctor` — Get all appointments for a doctor  
- `GET /api/appointments/midwife` — Get all appointments for a midwife  
- `PUT /api/appointments/:id` — Accept or reject an appointment  
- `GET /api/appointments/stats` — Get appointment statistics

---

#### 📝 Blogs

- `GET /api/blogs/` — Fetch all blog posts  
- `POST /api/blogs/` — Create a blog post (admin only)  
- `PUT /api/blogs/:id` — Update a blog post (admin only)  
- `DELETE /api/blogs/:id` — Delete a blog post (admin only)

---

### 🧪 Dev Commands

- Start development server:
  ```bash
  npm run dev

