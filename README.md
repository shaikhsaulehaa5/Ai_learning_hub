# 🤖 AI Learning Hub

### "Understand AI, one clear step at a time."

A beginner-friendly platform designed to make Artificial Intelligence easier to understand through interactive learning, practical activities, quizzes, and AI-powered assistance.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Live Demo](#-live-demo)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Variables](#-environment-variables)
- [Running the Project Locally](#-running-the-project-locally)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 📖 Project Overview

**AI Learning Hub** is a beginner-friendly educational website created to help learners explore and understand Artificial Intelligence in a simple and engaging way.

Learning AI can feel complicated, especially for beginners. This project aims to make the learning process easier by presenting AI concepts through clear lessons, quizzes, hands-on activities, and an AI tutor.

The platform combines a simple frontend with a Python-based backend and AI integration to create an accessible learning environment.

### 🎯 Project Objectives

- Make Artificial Intelligence easier to understand for beginners.
- Provide structured learning through clear lessons.
- Encourage active learning through quizzes and practical activities.
- Offer AI-powered assistance through an AI tutor.
- Support user authentication and learning progress storage using Supabase.
- Create an accessible and beginner-friendly learning experience.

---

## 🌐 Live Demo

Explore the deployed application:

**[🚀 Visit AI Learning Hub](https://shaikhsaulehaa5.github.io/Ai_learning_hub/)**

**Project Links:**

| Resource | Link |
|---|---|
| Live Website | [AI Learning Hub](https://shaikhsaulehaa5.github.io/Ai_learning_hub/) |
| GitHub Repository | [View Source Code](https://github.com/shaikhsaulehaa5/Ai_learning_hub) |
| Backend API | [Render Backend](https://ai-learning-hub-orku.onrender.com) |
| API Documentation | [Swagger UI](https://ai-learning-hub-orku.onrender.com/docs) |

---

## ✨ Key Features

AI Learning Hub is designed around the following learning capabilities:

### 📚 1. Beginner-Friendly Lessons
- Learn Artificial Intelligence concepts through clear explanations.
- Explore AI topics in an accessible learning format.
- Build foundational knowledge step by step.

### 📝 2. Interactive Quizzes
- Test your understanding of AI concepts.
- Reinforce learning through quiz-based activities.
- Evaluate your knowledge as you progress.

### 💻 3. Hands-On Activities
- Explore practical learning activities.
- Connect theoretical AI concepts with practical applications.
- Encourage learning through experimentation.

### 🤖 4. AI Tutor
- AI-powered learning assistance through the Groq API.
- Provides an AI integration point for learners seeking help.
- Supports a more interactive learning experience.

### 🔐 5. Authentication and Learning Progress
- Supabase integration for authentication.
- Supabase integration for storing learning progress.

---

## 🛠️ Technology Stack

The project uses frontend, backend, AI, database, and deployment technologies.

| Category | Technology | Purpose |
|---|---|---|
| Frontend | HTML | Website structure |
| Frontend | CSS | Styling and layout |
| Frontend | JavaScript | Frontend functionality |
| Backend | Python | Backend programming |
| Backend Framework | FastAPI | Building REST API services |
| Server | Uvicorn | Running the FastAPI application |
| AI Integration | Groq API | AI tutor integration |
| Authentication | Supabase | User authentication |
| Data Storage | Supabase | Learning progress storage |
| Version Control | Git | Source code management |
| Repository Hosting | GitHub | Code hosting and collaboration |
| Frontend Deployment | GitHub Pages | Hosting the frontend |
| Backend Deployment | Render | Hosting the backend API |

---

## 🏗️ Project Architecture

AI Learning Hub follows a frontend-backend architecture in which the frontend communicates with the Python backend, while the backend integrates with external services.

### Architecture Overview

```text
                 👩‍🎓 USER
                    |
                    |
                    v
          +----------------------+
          |      FRONTEND        |
          |                      |
          |      HTML            |
          |      CSS             |
          |    JavaScript        |
          +----------------------+
                    |
                    |
              API Requests
                    |
                    v
          +----------------------+
          |    FASTAPI BACKEND   |
          |                      |
          |       Python         |
          |       FastAPI        |
          |       Uvicorn         |
          +----------------------+
                    |
          +---------+----------+
          |                    |
          v                    v
 +----------------+   +----------------+
 |    GROQ API    |   |   SUPABASE     |
 |                |   |                |
 |    AI Tutor    |   | Authentication |
 |                |   | Progress Data |
 +----------------+   +----------------+
```

### How the Components Work Together

**1. Frontend (HTML, CSS, JavaScript)**

The frontend provides the user interface of AI Learning Hub. Learners interact with the website through its pages, lessons, quizzes, and learning activities.

**2. Backend (Python, FastAPI, Uvicorn)**

The FastAPI backend handles API requests from the frontend and provides the server-side functionality required by the application.

Uvicorn runs the FastAPI application as an ASGI server.

**3. AI Tutor (Groq API)**

The Groq API is integrated to support the AI tutor functionality. The backend communicates with the AI service to provide AI-powered assistance.

**4. Authentication and Storage (Supabase)**

Supabase provides authentication and learning progress storage capabilities.

It helps the application manage user authentication and store relevant learning progress data.

**5. Communication Flow**

The overall communication process is:

1. A learner interacts with the frontend.
2. The frontend sends an API request to the FastAPI backend when backend functionality is required.
3. The backend processes the request.
4. When required, the backend communicates with Groq or Supabase.
5. The backend returns the appropriate response to the frontend.
6. The frontend displays the result to the learner.

---

## 📂 Project Structure

The following is an illustrative folder structure for organizing the project. Update folder and file names to match the actual repository.

```text
Ai_learning_hub/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── backend/
│   │
│   ├── app/
│   │   ├── main.py
│   │   └── routes.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── .gitignore
│
└── README.md
```

### Folder and File Description

| File / Folder | Description |
|---|---|
| `index.html` | Main frontend HTML file |
| `css/` | Frontend styling files |
| `js/` | Frontend JavaScript files |
| `backend/` | Python backend application |
| `backend/app/` | FastAPI application modules |
| `main.py` | Illustrative FastAPI entry point |
| `routes.py` | Illustrative API route module |
| `requirements.txt` | Python dependency list |
| `.env` | Local environment configuration |
| `.gitignore` | Specifies files Git should ignore |
| `README.md` | Project documentation |

---

## ⚙️ Installation and Setup

Follow these steps to run AI Learning Hub on your local machine.

### Prerequisites

Make sure the following tools are installed:

- [Python](https://www.python.org/downloads/)
- [Git](https://git-scm.com/downloads)
- [Visual Studio Code](https://code.visualstudio.com/)
- A modern web browser

You should also have the required credentials and configuration for the Groq API and Supabase integrations.

### Step 1: Clone the Repository

Open PowerShell or the VS Code terminal.

```powershell
git clone https://github.com/shaikhsaulehaa5/Ai_learning_hub.git
```

Navigate into the project folder:

```powershell
cd Ai_learning_hub
```

### Step 2: Set Up the Backend

Navigate to the backend folder:

```powershell
cd backend
```

Create a Python virtual environment:

```powershell
python -m venv venv
```

Activate the virtual environment:

```powershell
.\venv\Scripts\Activate.ps1
```

If PowerShell blocks script execution, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then activate the environment again:

```powershell
.\venv\Scripts\Activate.ps1
```

### Step 3: Install Backend Dependencies

If the project contains a `requirements.txt` file:

```powershell
pip install -r requirements.txt
```

If a dependency file has not been created, install the required packages according to the backend imports:

```powershell
pip install fastapi "uvicorn[standard]" groq supabase python-dotenv
```

---

## 🔑 Environment Variables

AI Learning Hub uses external services that may require API keys and configuration values.

Sensitive credentials should be stored in environment variables rather than directly inside source code.

### Configuration

Create a `.env` file inside the backend directory if the backend is configured to load environment variables from that location.

Example template:

```env
GROQ_API_KEY=your_groq_api_key_here

SUPABASE_URL=your_supabase_project_url_here

SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Important:** These are illustrative variable names. Use the exact names expected by the project's backend code.

### Where to Obtain Configuration Values

| Variable | Source |
|---|---|
| Groq API Key | [Groq Console](https://console.groq.com/) |
| Supabase Project URL | [Supabase Dashboard](https://supabase.com/dashboard) |
| Supabase Anon/Publishable Key | Supabase Project API Settings |

### Security Best Practices

- Never upload your `.env` file to GitHub.
- Never expose your Groq API key in frontend JavaScript.
- Keep private credentials on the backend.
- Never expose Supabase service-role or secret keys in frontend code.
- Use GitHub Secrets or Render environment variables for deployment configuration.
- Add `.env` to `.gitignore`.
- Use only the appropriate public Supabase key in frontend applications when required by the Supabase configuration and security policies.

Example `.gitignore` entries:

```gitignore
.env
.env.*
!.env.example

venv/
.venv/
__pycache__/
*.pyc
```

---

## ▶️ Running the Project Locally

The frontend and backend can be run separately during development.

### 1. Start the Backend

Open PowerShell and navigate to the backend directory:

```powershell
cd backend
```

Activate the virtual environment if it is not already active:

```powershell
.\venv\Scripts\Activate.ps1
```

Start the FastAPI server using the application's actual Python module path.

For example, if the application entry point is `app/main.py` and the FastAPI instance is named `app`:

```powershell
uvicorn app.main:app --reload
```

The backend will generally be available at:

```text
http://127.0.0.1:8000
```

Open the API documentation:

```text
http://127.0.0.1:8000/docs
```

### 2. Start the Frontend

Open a second PowerShell terminal.

Navigate to the frontend directory (the directory containing `index.html`):

```powershell
cd path\to\Ai_learning_hub
```

If the frontend is in the project root, you can start a simple local development server using Python:

```powershell
python -m http.server 5500
```

Open the frontend in your browser:

```text
http://localhost:5500
```

**Note:** The frontend API configuration must point to the locally running backend when testing backend-connected features. The actual configuration file and variable name depend on the project's JavaScript implementation.

---

## 🔌 API Documentation

The backend is built using FastAPI and provides API documentation through Swagger UI.

### Deployed API

**Backend URL:**

https://ai-learning-hub-orku.onrender.com

**Interactive API Documentation:**

https://ai-learning-hub-orku.onrender.com/docs

### Swagger UI

FastAPI automatically provides an interactive API documentation interface.

Through Swagger UI, developers can:

- View registered API endpoints.
- Check supported HTTP methods.
- Inspect request parameters and schemas.
- Understand response formats.
- Test available endpoints directly from the browser.

### API Endpoint Reference

The exact application endpoints and their request/response formats should be taken from the deployed Swagger documentation.

| Resource | Description |
|---|---|
| Backend API | Main deployed backend address |
| `/docs` | Interactive Swagger API documentation |
| `/openapi.json` | OpenAPI specification, if enabled |

To explore the available API routes, visit:

[Open AI Learning Hub API Documentation](https://ai-learning-hub-orku.onrender.com/docs)

---

## 🚀 Deployment

AI Learning Hub uses GitHub Pages for frontend hosting and Render for backend hosting.

### 1. Frontend Deployment – GitHub Pages

The frontend is deployed using GitHub Pages.

**Live Frontend:**

https://shaikhsaulehaa5.github.io/Ai_learning_hub/

GitHub Pages provides static website hosting directly from a GitHub repository.

General deployment process:

1. Push the frontend source code to GitHub.
2. Open the repository on GitHub.
3. Navigate to **Settings → Pages**.
4. Configure the appropriate publishing source.
5. Select the required branch and folder.
6. Save the configuration.
7. Wait for GitHub Pages to publish the website.

**Important:** Since the project uses GitHub Pages, frontend assets and API configuration must account for the repository's deployment path. Backend-connected functionality also requires the deployed API URL.

### 2. Backend Deployment – Render

The Python FastAPI backend is deployed using Render.

**Deployed Backend:**

https://ai-learning-hub-orku.onrender.com

General deployment process:

1. Connect the GitHub repository to Render.
2. Create a Web Service.
3. Select the appropriate backend root directory.
4. Configure the Python runtime and dependencies.
5. Add the required environment variables in Render's dashboard.
6. Configure the build and start commands.
7. Deploy the backend application.
8. Verify the deployed API and Swagger documentation.

Example Uvicorn start command, assuming the entry point is `app/main.py`:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

The actual module path and deployment commands should match the backend configuration.

---

## 🔮 Future Improvements

The following enhancements could make AI Learning Hub more useful and engaging:

- **Expanded Learning Content:** Add more AI topics and structured learning modules.
- **Advanced Quizzes:** Introduce additional question types and difficulty levels.
- **Learning Dashboard:** Provide a more detailed overview of individual learning progress.
- **Personalized Learning:** Recommend learning materials based on user interests and progress.
- **Improved AI Tutor:** Enhance the AI tutor with more learning-focused capabilities.
- **Progress Analytics:** Introduce visual reports to help learners understand their progress.
- **Mobile Responsiveness:** Further improve the experience across different screen sizes.
- **Additional Practical Projects:** Include more hands-on activities related to real-world AI applications.

---

## 👩‍💻 Author

**Sauleha Shaikh**

Student Developer | AI & Data Science

### Connect With the Project

- **GitHub:** [@shaikhsaulehaa5](https://github.com/shaikhsaulehaa5)
- **Project Repository:** [AI Learning Hub](https://github.com/shaikhsaulehaa5/Ai_learning_hub)
- **Live Project:** [AI Learning Hub Website](https://shaikhsaulehaa5.github.io/Ai_learning_hub/)

---

## ⭐ Support the Project

If you find AI Learning Hub interesting or useful, consider giving the repository a **star ⭐ on GitHub**.

Your support helps encourage further development and improvement.

---

<p align="center">

  **🤖 AI Learning Hub**

  *"Understand AI, one clear step at a time."*

  Made with ❤️ for learners exploring Artificial Intelligence.

</p>
