# PFE Tracker Backend (2025-2026)

This is the Node.js backend for our PFE management app. The goal is to build a REST API to handle projects, sprints, tasks, and reports for students and supervisors.

### Core Tech

- **Runtime:** Node.js & Express.js
- **Database:** MongoDB & Mongoose
- **Auth:** JSON Web Tokens (JWT)
- **Testing:** Postman

---

## How to Run This Project

1.  **Clone the repo:**

    ```bash
    git clone [https://github.com/YourUsername/pfe-backend-2026.git](https://github.com/inesCherif/pfe-backend-2026.git)
    cd pfe-backend-2026
    ```

2.  **Install packages:**

    ```bash
    npm install
    ```

3.  **Set up your `.env` file:**
    Create a `.env` file in the root folder and add your own MongoDB connection string and a JWT secret.

    ```env
    DATABASE_URL="YOUR_MONGODB_CONNECTION_STRING"
    JWT_SECRET="ANY_RANDOM_SECRET_KEY"
    ```

4.  **Start the server:**
    ```bash
    npm run dev
    ```
    The server will be running on `http://localhost:5000`.

---

## Team Responsibilities

- **Team A:** Projects & Sprints
- **Team B:** User Stories & Reports
- **Team C:** Tasks & Workflow
- **Team D:** Validations & Meetings

---

## Weekly Progress Log

### **Week 1 (Oct 13 - 19)**

**Team:** A

**Update:**
Got the initial project foundation set up this week.

- Created the Node.js project structure, server, and connected it to our MongoDB Atlas database.
- Built the core user authentication (`/signup` and `/signin` endpoints are working with JWTs).
- Set up this GitHub repository and our team workflow.
- The base project is now ready for everyone to clone and start working on their features.

---

## Project Deadlines

- **By Oct 26th:**
  - Team A: CRUD for Projects & Sprints.
  - Team B: CRUD for User Stories.
- **By Nov 9th:**
  - Team C: CRUD for Tasks & status workflow.
  - Team B: Report uploading feature.
  - Team D: CRUD for Meetings.
- **By Nov 23rd:**
  - Team D: Implement validation logic.
  - Team A: Start dashboard endpoints.
  - All Teams: Start writing Postman tests.
- **By Dec 7th (Final Push):**
  - Finalize all features, complete Postman collections, and fix any remaining bugs.
