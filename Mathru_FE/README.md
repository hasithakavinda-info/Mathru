# 📁 Frontend (/frontend)
### 🧰 Tech Stack
React.js (Vite)

Tailwind CSS

React Router DOM

React Icons

LocalStorage (JWT token storage)

📦 Installation
Clone the repository

  ```bash
  git clone https://github.com/your-username/mathru-frontend.git
  ```
  ```bash
  cd mathru-frontend
  ```
Install dependencies

```bash
  npm install
```
Run the frontend
  
  ```bash
  npm run dev
  ```
App will run at: http://localhost:5173

⚙️ Optional .env Setup
env
Copy
Edit
VITE_BACKEND_URL=http://localhost:5000
You can update your fetch URLs to use import.meta.env.VITE_BACKEND_URL

📂 Project Structure
```bash
frontend/
├── components/           # Reusable UI elements (forms, cards, buttons)
├── pages/                # Route pages for each user role
├── assets/               # Static files (images, icons)
├── App.jsx               # Main router and layout logic
├── main.jsx              # Vite entry
└── index.css             # Tailwind base + custom styles

```
### 🧭 Navigation
Role-based dashboards
```bash

/admin/dashboard

/doctor/dashboard

/midwife/dashboard

/mother/dashboard

```

Additional features

Blog post management (admin)

Appointment system (doctor, midwife, mother)

Health record access (midwife)

Mother profile creation & tracking

### 🔐 Authentication
Login stores JWT in localStorage

Token sent in Authorization: Bearer <token> headers

UI and routes are protected by user role

###🧪 Development
Backend Scripts
bash
Copy
Edit
npm run dev       # Start backend with nodemon
Frontend Scripts
```bash
npm run dev       # Start frontend (Vite)
npm run build     # Production build
npm run preview   # Preview build
```
### 📬 Feedback / Issues
Please open an Issue or Pull Request for contributions, bug reports, or feature requests.

### 👥 Author & License
Developed by [Your Name or Team]
MIT License © 2025

Let me know if you want:
- To split this into separate physical files for copy-paste.
- To include Postman collection or sample API calls.
- A project logo or shield badges at the top.







