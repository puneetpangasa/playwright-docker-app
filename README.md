# 🧪 Playwright Docker App

A full-stack web application built with React and Express, containerized using Docker, and tested end-to-end with Playwright.

## 🚀 Features

- 🔐 Login and registration with password validation
- 🧪 Playwright tests for form validation and flow
- 🐳 Dockerized frontend and backend
- 📦 Clean project structure with `.gitignore` and modular components

## 🛠️ Tech Stack

- **Frontend**: React (JavaScript)
- **Backend**: Express (Node.js)
- **Testing**: Playwright
- **Containerization**: Docker & Docker Compose

## 📦 Project Structure


my-app/ ├── backend/ │   ├── server.js │   ├── Dockerfile ├── frontend/ │   ├── src/ │   ├── Dockerfile ├── tests/ │   ├── register.spec.ts ├── docker-compose.yml ├── .gitignore └── README.md


## 🧪 Running Tests

```bash
npx playwright test

🐳 Running with Docker

docker compose up --build

Frontend: http://localhost:3000

Backend: http://localhost:3001

📚 Future Enhancements

MongoDB integration for persistent user storage

GitHub Actions for CI/CD

Password hashing and JWT authentication

👨‍💻 Author

Puneet — Test Lead with expertise in automation.
