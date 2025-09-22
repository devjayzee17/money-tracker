# 🔐 React App with Vite, Tailwind, and Role-Based Routing

This is a modern, responsive React application built with:

- ⚡️ Vite (for fast development)
- ⚛️ React + TypeScript
- 💨 Tailwind CSS (utility-first styling)
- 🧭 React Router v6+ (with nested and protected routes)
- 🔐 Role-based authentication using localStorage (admin/user)
- 🛡️ ProtectedRoute & RoleProtectedRoute components

---

## 🚀 Features

- [x] React + TypeScript via Vite
- [x] TailwindCSS for styling
- [x] React Router with nested routes
- [x] Auth-based route protection
- [x] Role-based access (admin/user)
- [x] Simple login simulation
- [x] Clean file structure
- [x] Responsive layout

---

## 📁 Folder Structure

src/
├── layouts/ # Shared layouts (e.g., nav)
│ └── MainLayout.tsx
├── pages/ # All route pages
│ ├── Home.tsx
│ ├── About.tsx
│ ├── Login.tsx
│ ├── Dashboard.tsx
│ ├── Profile.tsx
│ ├── Settings.tsx
│ ├── Admin.tsx
│ └── Unauthorized.tsx
├── routes/ # Routing utilities
│ ├── ProtectedRoute.tsx
│ └── RoleProtectedRoute.tsx
├── App.tsx
└── main.tsx