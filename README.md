# Expense Pro

A comprehensive expense tracking application with receipt scanning (OCR) and full-stack capabilities. Built for a seamlessly tracking your expenses, analyzing your spending habits, and securely managing your financial data.

## Features

- **User Authentication:** Secure signup and login functionality using JWT and bcrypt.
- **Expense Tracking:** Add, edit, delete, and view your daily expenses.
- **Receipt Scanning (OCR):** Upload receipts and automatically extract expense data using Tesseract.js.
- **Interactive UI:** A highly responsive and animated user interface built with React and Framer Motion.
- **RESTful API:** A robust Node.js/Express backend that handles all business logic and database interactions.
- **Database Integration:** Utilizes MySQL with Sequelize ORM for reliable data persistence.

## Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Framer Motion
- Tailwind CSS / CLSX / Tailwind Merge
- Axios
- Lucide React

### Backend
- Node.js & Express.js
- Sequelize (MySQL2)
- Tesseract.js (OCR)
- Multer (File Uploads)
- JSONWebToken (JWT) & bcryptjs (Local Auth Strategy)
- dotenv & cors

## Getting Started

### Prerequisites
- Node.js (v18+)
- MySQL Database

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/SohamLonkar1026/Todo_x_Hackathon.git
   cd expense-pro
   ```

2. Setup Backend
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` directory based on your configuration (e.g. database credentials, JWT secret).
   
   Run the backend development server:
   ```bash
   npm start
   ```

3. Setup Frontend
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

## License

This project is licensed under the ISC License.
