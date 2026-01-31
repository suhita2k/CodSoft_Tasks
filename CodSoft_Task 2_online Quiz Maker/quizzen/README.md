# 🎯 Quiz Zen - Online Quiz Maker

<div align="center">
  <h3>QZ</h3>
  <p><strong>Create, Take, and Master Quizzes with Ease</strong></p>
  <p>A modern, full-featured quiz platform with specialized Engineering Quiz support</p>
  
  ![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Project Structure](#-project-structure)
- [Usage Guide](#-usage-guide)
- [Engineering Quiz Feature](#-engineering-quiz-feature)
- [API Reference](#-api-reference)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🔐 User Authentication
- **User Registration** - Create an account with username, email, and password
- **Secure Login** - Email and password authentication
- **Session Management** - Token-based authentication with localStorage
- **Protected Routes** - Quiz creation restricted to authenticated users
- **Logout** - Secure session termination

### 🏠 Home Page
- Welcoming hero section with call-to-action buttons
- Featured quizzes carousel
- Engineering quizzes showcase
- Quick navigation to all features

### 📝 Quiz Creation
- Create quizzes with title and description
- Add unlimited multiple-choice questions
- Each question supports 4+ options
- Visual correct answer selection
- **Category Selection**: General, Engineering, Science, History, Other
- **Engineering Branch Support**: CSE, ECE, EEE, MECH, CIVIL
- Subject/topic tagging for engineering quizzes

### 📚 Quiz Listing
- Browse all available quizzes
- **Search functionality** - Find quizzes by title or description
- **Category filters** - Filter by quiz category
- **Branch filters** - Filter engineering quizzes by branch
- Quiz cards with detailed information
- Creator attribution

### 🎮 Quiz Taking
- One question at a time display
- Progress bar tracking
- Question navigator for easy navigation
- Visual feedback on answer selection
- Submit confirmation modal
- Branch-themed UI for engineering quizzes

### 📊 Results & Analytics
- Circular score display with percentage
- Letter grade (A+ to F)
- Correct/wrong answer breakdown
- Detailed answer review
- Branch and subject display for engineering quizzes
- Retake quiz option

### 📱 Dashboard
- Personal quiz statistics
- List of created quizzes
- Quick quiz management (delete, preview)
- Engineering quiz breakdown by branch

### 🎨 UI/UX
- **Fully Responsive** - Works on mobile, tablet, and desktop
- **Modern Design** - Clean, intuitive interface
- **Smooth Animations** - Fade-in effects and transitions
- **Branch-specific Themes** - Unique colors for each engineering branch
- **Accessibility** - Keyboard navigation support

---

## 🚀 Demo

### Test Credentials
```
Email: john@example.com
Password: password123
```

Or create a new account to get started!

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI Component Library |
| **TypeScript** | Type Safety |
| **Vite** | Build Tool & Dev Server |
| **Tailwind CSS** | Styling Framework |
| **React Context** | State Management |
| **localStorage** | Data Persistence |

---

## 🏁 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** (v16.x or higher) - [Download](https://nodejs.org/)
- **npm** (v8.x or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)

Verify installation:
```powershell
node --version
npm --version
git --version
```

### Installation

1. **Clone the repository**
   ```powershell
   git clone https://github.com/yourusername/quiz-zen.git
   cd quiz-zen
   ```

2. **Install dependencies**
   ```powershell
   npm install
   ```

3. **Start the development server**
   ```powershell
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Running the App

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 📁 Project Structure

```
quiz-zen/
├── 📄 index.html              # HTML entry point
├── 📄 package.json            # Dependencies & scripts
├── 📄 tailwind.config.js      # Tailwind configuration
├── 📄 postcss.config.js       # PostCSS configuration
├── 📄 vite.config.ts          # Vite configuration
├── 📄 tsconfig.json           # TypeScript configuration
├── 📄 README.md               # Project documentation
│
└── 📁 src/
    ├── 📄 App.tsx             # Main application component
    ├── 📄 main.tsx            # React entry point
    ├── 📄 index.css           # Global styles & Tailwind
    ├── 📄 vite-env.d.ts       # Vite type declarations
    │
    ├── 📁 types/
    │   └── 📄 index.ts        # TypeScript interfaces & types
    │
    ├── 📁 utils/
    │   └── 📄 storage.ts      # localStorage utilities & sample data
    │
    ├── 📁 context/
    │   └── 📄 AuthContext.tsx # Authentication context & provider
    │
    └── 📁 pages/
        ├── 📄 HomePage.tsx        # Landing page
        ├── 📄 LoginPage.tsx       # User login
        ├── 📄 RegisterPage.tsx    # User registration
        ├── 📄 CreateQuizPage.tsx  # Quiz creation form
        ├── 📄 QuizzesPage.tsx     # Quiz listing & filters
        ├── 📄 TakeQuizPage.tsx    # Quiz taking interface
        ├── 📄 ResultsPage.tsx     # Quiz results display
        └── 📄 DashboardPage.tsx   # User dashboard
```

---

## 📖 Usage Guide

### Creating a Quiz

1. **Login or Register** - Authentication required
2. **Click "Create Quiz"** - Navigate to creation page
3. **Fill Quiz Details**:
   - Enter quiz title
   - Add description
   - Select category (General, Engineering, etc.)
   - If Engineering, select branch and subject
4. **Add Questions**:
   - Enter question text
   - Add 4 options
   - Click on the correct answer to select it
   - Add more questions as needed
5. **Save Quiz** - Click "Create Quiz" button

### Taking a Quiz

1. **Browse Quizzes** - Go to "Take Quiz" page
2. **Filter** - Use category/branch filters or search
3. **Select Quiz** - Click "Start Quiz"
4. **Answer Questions** - Select one option per question
5. **Navigate** - Use Next/Previous or question numbers
6. **Submit** - Click "Submit Quiz" when done
7. **View Results** - See score, percentage, and review answers

### Managing Quizzes

1. **Go to Dashboard** - Click username or "My Quizzes"
2. **View Statistics** - See quiz creation stats
3. **Manage Quizzes** - Delete or take your quizzes

---

## 🎓 Engineering Quiz Feature

Quiz Zen includes specialized support for Engineering quizzes with 5 branches:

| Branch | Icon | Color Theme |
|--------|------|-------------|
| **Computer Science (CSE)** | 💻 | Blue |
| **Electronics & Communication (ECE)** | 📡 | Purple |
| **Electrical Engineering (EEE)** | ⚡ | Yellow |
| **Mechanical Engineering (MECH)** | ⚙️ | Orange |
| **Civil Engineering (CIVIL)** | 🏗️ | Green |

### Features
- Branch-specific filtering on quiz listing
- Unique color themes for each branch
- Subject/topic tagging
- Branch statistics in dashboard
- Themed UI elements during quiz taking

### Sample Engineering Quizzes Included
- Data Structures Fundamentals (CSE)
- Digital Electronics Basics (ECE)
- Power Systems Engineering (EEE)
- Thermodynamics Basics (MECH)
- Structural Engineering Basics (CIVIL)

---

## 📚 API Reference

### Data Types

#### User
```typescript
interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: string;
}
```

#### Quiz
```typescript
interface Quiz {
  id: string;
  title: string;
  description: string;
  creatorId: string;
  creatorName: string;
  questions: Question[];
  createdAt: string;
  category?: QuizCategory;
  branch?: EngineeringBranch;
  subject?: string;
}
```

#### Question
```typescript
interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}
```

### Storage Functions

| Function | Description |
|----------|-------------|
| `getUsers()` | Get all registered users |
| `saveUser(user)` | Save new user |
| `getQuizzes()` | Get all quizzes |
| `saveQuiz(quiz)` | Save new quiz |
| `deleteQuiz(id)` | Delete quiz by ID |
| `getCurrentUser()` | Get logged-in user |
| `setCurrentUser(user)` | Set current user session |
| `clearCurrentUser()` | Logout current user |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Steps to Contribute

1. **Fork the repository**
   ```powershell
   git clone https://github.com/yourusername/quiz-zen.git
   ```

2. **Create a feature branch**
   ```powershell
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow existing code style
   - Add comments where necessary
   - Update documentation if needed

4. **Commit your changes**
   ```powershell
   git commit -m "Add amazing feature"
   ```

5. **Push to your branch**
   ```powershell
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**

### Contribution Ideas

- [ ] Add quiz timer functionality
- [ ] Implement quiz categories (difficulty levels)
- [ ] Add quiz sharing via URL
- [ ] Implement leaderboard system
- [ ] Add quiz analytics for creators
- [ ] Support for image-based questions
- [ ] Add dark mode toggle
- [ ] Implement quiz import/export
- [ ] Add social login (Google, GitHub)
- [ ] Create quiz templates

---

## 🐛 Troubleshooting

### Common Issues

**PowerShell Execution Policy Error**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Port Already in Use**
```powershell
npm run dev -- --port 3000
```

**Node Modules Issues**
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

**TypeScript Errors**
```powershell
npm run lint
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Quiz Zen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI Library
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
- [Vite](https://vitejs.dev/) - Build Tool
- [TypeScript](https://www.typescriptlang.org/) - Type Safety

---

<div align="center">
  <p>Made with ❤️ by Quiz Zen Team</p>
  <p>
    <a href="#-quiz-zen---online-quiz-maker">Back to Top ⬆️</a>
  </p>
</div>