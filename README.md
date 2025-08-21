# GEMGEM Order Management System - Frontend (Vue 3)

A sleek and modern frontend application built with Vue.js 3 and Tailwind CSS for managing jewelry orders created through the GEMGEM backend API.

---

## 🚀 Installation and Setup

### Requirements
- Node.js 20.19+ or higher
- npm 9+ (comes with Node.js)
- GEMGEM backend API running and accessible (default: http://localhost:8000/api/v1)

### 1. Clone and Install

- git clone <your-repo-url>
- cd frontend
- npm install

### 2. Environment Configuration

- Create a `.env` file in `frontend` directory with:

- VITE_API_URL=http://localhost:8000/api/v1

- Adjust the URL if your backend API runs on a different host or port.

### 3. Run Development Server

- npm run dev

- Access the app at [http://localhost:5173](http://localhost:5173) (default Vite port).

### 4. Build for Production

- npm run build
- npm run preview

---

## 🛠 Usage

This project connects to the GEMGEM backend API, providing:

- **Order Creation**: Fill the form with customer name, item name, and price to add new orders.
- **Order Listing**: View all existing orders with details.
- **Status Updates**: Change status of pending orders via dropdown (`paid` or `cancelled`).
- **Input Validation**: User-friendly validation messages and form controls.
- **Responsive UI**: Works well on desktops and mobile devices.

---

## ⚙️ Scripts

| Command             | Description                     |
| ---------------     | ------------------------------- |
| `npm run dev`       | Starts the development server   |
| `npm run build`     | Builds production assets        |
| `npm run preview`   | Preview production build        |

---

## 🎨 Styling

- Tailwind CSS v3 is used for utility-first styling.
- Custom classes and animations are defined in `style.css`.
- Uses responsive layouts and accessible UI patterns.

---

## 📡 API Communication

- Uses Axios in `src/services/api.js` for RESTful communication with backend.
- API base URL is configurable via environment variable.
- Handles loading states and error feedback gracefully.
