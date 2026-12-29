# 💻 CRUD Operations Dashboard

A responsive CRUD application built with **React.js**, **Vite**, **React Router**, and **Axios**. It allows users to create, read, update, and delete records on a **MockAPI** REST backend, styled with **Bootstrap 5** and a **dark/light theme toggle**.

---

## 🚀 Live Demo
👉 **[View Live CRUD Dashboard](https://05-crud-operations.vercel.app/)**

---

## ✨ Features
- **Full CRUD Functionality:** Create (`POST`), Read (`GET`), Update (`PUT`), and Delete (`DELETE`) records using Axios.
- **Client-Side Routing:** Smooth navigation across `/`, `/read`, and `/update/:id` using React Router DOM.
- **Loading & Error Handling:** Displays a loading spinner during API requests and shows error messages if a request fails.
- **Form Validation:** Clean, consistent form layout and validation across Create and Update pages.
- **Dark / Light Theme:** Global theme toggle managed via React state.
- **Responsive UI:** Built with Bootstrap 5 and custom CSS3 styles.

---

## 🔄 How it Works
1. **Create (`/`):** Users submit a form which sends an Axios `POST` request to save a new record on MockAPI.
2. **Read (`/read`):** On load, `useEffect` fetches all records via `GET` and displays them in a table with loading/error states and delete (`DELETE`) buttons.
3. **Update (`/update/:id`):** Clicking Edit opens the record's form pre-filled with existing data, and submitting sends a `PUT` request to update it.

---

## 📦 Tech Stack
- **Frontend:** React.js (Functional Components & Hooks)
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Backend / API:** MockAPI (REST API)
- **Styling:** Bootstrap 5 & Custom CSS
- **Build Tool:** Vite

---

## 📂 Project Structure
```text
src/
├── components/
│   ├── Create.jsx   # Form to add new records (POST)
│   ├── Read.jsx     # Table listing records with edit/delete actions (GET / DELETE)
│   └── Update.jsx   # Form to edit existing records by ID (PUT)
├── App.jsx          # Main layout, routing, and theme toggle state
└── App.css          # Custom styling and dark mode overrides
```

---

## 🖥️ Run Locally
```bash
git clone https://github.com/siddharthjohare/05-CRUD-operations.git
cd 05-CRUD-operations
npm install
npm run dev
```

---

## 🔧 Future Improvements
- Move the MockAPI base URL to a `.env` file
- Replace browser alerts with toast notifications
- Add search and filter options on the Read table
