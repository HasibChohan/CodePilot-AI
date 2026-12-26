# 🚀 CodePilot AI

### AI-Powered Intelligent Code Review Assistant

CodePilot AI is a full-stack AI-powered code review application
designed to help developers identify bugs, improve code quality,
and understand programming mistakes through intelligent feedback.

Powered by Google Gemini AI, CodePilot transforms raw source code
into structured, actionable insights within seconds.

## 🌐 Live Demo

https://code-pilot-ai-3wkt.vercel.app

## ✨ Key Features

- AI-powered bug detection
- Code quality scoring (0–100)
- Bug severity classification
- AI-generated code corrections
- Detailed explanations of programming errors
- Multiple programming language support
- Real-time code analysis
- Interactive code editor
- Modern dark-themed user interface
- Structured AI responses

## 🛠️ Technology Stack

| Category | Technology |
|----------|------------|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| AI Model | Google Gemini AI |
| Integration | REST API |
| Styling | CSS |
| Version Control | Git & GitHub |
| Deployment | Vercel |

## 🧠 AI Engineering Concepts

- Prompt Engineering
- System Instructions
- Large Language Model Integration
- Temperature Configuration
- Structured JSON Output
- AI Response Validation
- Hallucination Mitigation Techniques
- API Integration
- Error Handling

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[Rate Limiting]
    D --> E[Input Validation]
    E --> F[Gemini AI API]
    F --> G[AI Response Validation]
    G --> H[Structured JSON Response]
    H --> B
    B --> I[Code Review Dashboard]
```

## ⚙️ How It Works

1. The user enters source code.
2. The user selects a programming language.
3. The frontend sends the code to the backend API.
4. The backend validates the incoming request.
5. Gemini AI analyzes the submitted code.
6. The AI generates a structured review.
7. The backend validates the AI response.
8. The frontend displays bugs, quality scores,
   corrected code, and explanations.

## 🔐 Security Features

- Server-side API key management
- Environment variables
- Basic IP-based rate limiting
- CORS configuration
- Input validation
- Request size restrictions
- Code length restrictions
- AI response validation
- Secure error handling

## 📁 Project Structure

```text
CodePilot-AI/
├── src/
│   ├── App.jsx
│   └── ...
├── server/
│   ├── index.js
│   ├── package.json
│   └── .env
├── public/
├── package.json
├── .gitignore
└── README.md
```

The .env file is local only and is not included in GitHub.

## 💻 Local Installation

### Clone the Repository

```bash
git clone https://github.com/HasibChohan/CodePilot-AI.git
cd CodePilot-AI
```

### Install Frontend Dependencies

```bash
npm install
```

### Install Backend Dependencies

```bash
cd server
npm install
```

### Configure Environment Variables

Create a .env file inside the server directory.

```env
GEMINI_API_KEY=your_api_key_here
```

### Start Backend

```bash
node index.js
```

### Start Frontend

Open another terminal in the project root.

```bash
npm run dev
```

For local backend testing, configure the frontend API endpoint
to use http://localhost:5000/api/review.

## 📈 Future Enhancements

- User authentication
- Code review history
- GitHub repository integration
- AI-powered security vulnerability detection
- Automated test case generation
- Persistent rate limiting
- Multi-file code analysis
- Downloadable code review reports
- Developer analytics dashboard

## ⚠️ Limitations

AI-generated reviews may contain inaccuracies.
Developers should verify suggested fixes before using them
in production environments.

The current in-memory rate limiter is instance-specific
and is not a distributed production-level rate limiter.

## 👨‍💻 Developer

**Muhammad Haseeb**

Software Engineering Student | AI & Full Stack Development

GitHub: https://github.com/HasibChohan## 📸 Application Preview

![CodePilot AI Dashboard](screenshots/codepilot-review.png)



---

### ⭐ If you find this project useful, consider starring the repository.

**Built with React, Node.js, Express.js & Google Gemini AI.**