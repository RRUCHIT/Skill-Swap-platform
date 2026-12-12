# Skill Swap - Peer-to-Peer Learning Platform

Skill Swap is a community-driven platform where users can exchange their expertise through a bartering system. Whether you want to teach coding and learn cooking, or share marketing tips for language lessons, Skill Swap connects you with the right partners.

## 🚀 Admin Access
- **Email**: `admin@skillswap.com`
- **Password**: `admin123`

---

## 📂 Project Documentation & Resources

| Document | Format | Best For... | Description |
| :--- | :--- | :--- | :--- |
| **SRS (Software Requirements Specification)** | [SRS.pdf](./docs/SRS.pdf) | Formal Requirements | Comprehensive details of functional and non-functional requirements. |
| **Architecture Diagram** | [Architecture.png](./docs/Architecture.png) | Technical Clarity | High-level system design including MERN stack integration. |
| **User Manual** | [User_Manual.docx](./docs/User_Manual.docx) | UX/UI Showcase | Step-by-step guide for users to navigate and use the platform. |
| **Project Report** | [Project_Report.pdf](./docs/Project_Report.pdf) | General Overview | Detailed summary of project goals, implementation, and outcomes. |
| **Testing Report** | [Testing_Report.xlsx](./docs/Testing_Report.xlsx) | Reliability Proof | Comprehensive test cases and results for backend and frontend. |

---

## 🛠️ Tech Stack
- **Frontend**: React.js, Vite, Bootstrap 5, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: Session-based with bcrypt password hashing

## 🌟 Key Features
- **Skill Matching**: Smart search and filtering for users with complementary skills.
- **Swap Requests**: Send and manage formal skill exchange requests.
- **Admin Panel**: Complete dashboard for managing users, announcements, and site stats.
- **Feedback System**: Rating and review system for completed swaps.
- **Announcements**: Admin-controlled broadcast system for platform updates.

## 🏁 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   cd frontend
   npm install
   ```
3. Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   SESSION_SECRET=your_secret_key
   ```
4. Seed the admin user:
   ```bash
   node seedAdmin.js
   ```
5. Start the development servers:
   ```bash
   # From root (Starts Backend)
   npm start
   
   # From /frontend (Starts Vite)
   npm run dev
   ```

