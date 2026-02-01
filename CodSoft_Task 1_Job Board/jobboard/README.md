# 🧘 Work Zen - Multi-Role Job Board Application

<div align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</div>

<div align="center">
  <h3>🚀 A Modern Job Board Connecting Talent with Opportunities</h3>
  <p>Work Zen is a full-featured job board web application that connects job seekers, employers, recruiters, and administrators on a single platform.</p>
</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [User Roles](#-user-roles)
- [Available Scripts](#-available-scripts)
- [Screenshots](#-screenshots)
- [API Endpoints](#-api-endpoints)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🔐 Authentication & Security
- ✅ Secure signup and login with JWT & bcrypt
- ✅ Role-based access control (Candidate, Employer, Recruiter, Admin)
- ✅ Email verification for new users
- ✅ Password reset and recovery via email
- ✅ Social login support (Google, LinkedIn, GitHub)

### 💼 Job Management
- ✅ Create, edit, and delete job postings
- ✅ Comprehensive job details (title, description, skills, location, salary)
- ✅ Job search with keyword filtering
- ✅ Filter by location, job type, salary, and experience
- ✅ Pagination for job listings
- ✅ Save/bookmark favorite jobs

### 📄 Resume Management
- ✅ Drag & drop resume upload
- ✅ Support for PDF, DOC, DOCX formats
- ✅ File size validation (max 5MB)
- ✅ Resume preview and download
- ✅ Resume history tracking

### 📊 Dashboards
- ✅ **Candidate Dashboard**: Profile management, applied jobs, saved jobs
- ✅ **Employer Dashboard**: Company profile, job postings, applications
- ✅ **Admin Dashboard**: User management, platform analytics

### 🎨 User Experience
- ✅ Mobile-responsive design
- ✅ Dark mode / Light mode toggle
- ✅ Modern UI with smooth animations
- ✅ Real-time search and filtering

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 18, TypeScript, Tailwind CSS |
| **Build Tool** | Vite 5 |
| **Routing** | React Router DOM 6 |
| **Icons** | Lucide React |
| **State Management** | React Context API |
| **Styling** | Tailwind CSS with Dark Mode |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v9 or higher) or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/work-zen.git
   cd work-zen
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### PowerShell (Windows)

```powershell
# Navigate to project directory
cd C:\Users\YourName\Projects\work-zen

# Install dependencies and run
npm install
npm run dev
```

---

## 📁 Project Structure

```
work-zen/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.tsx       # Navigation bar with dark mode toggle
│   │   ├── JobCard.tsx      # Job listing card component
│   │   └── ResumeUpload.tsx # Resume upload component
│   ├── context/             # React Context providers
│   │   ├── AuthContext.tsx  # Authentication context
│   │   └── ThemeContext.tsx # Theme (dark/light mode) context
│   ├── data/                # Mock data
│   │   └── mockData.ts      # Sample jobs, companies, users
│   ├── pages/               # Page components
│   │   ├── HomePage.tsx     # Landing page
│   │   ├── JobsPage.tsx     # Job listings page
│   │   ├── JobDetailsPage.tsx    # Single job details
│   │   ├── LoginPage.tsx    # Login page
│   │   ├── RegisterPage.tsx # Registration page
│   │   ├── CompaniesPage.tsx     # Companies listing
│   │   ├── CandidateDashboard.tsx    # Candidate dashboard
│   │   ├── EmployerDashboard.tsx     # Employer dashboard
│   │   ├── RecruiterDashboard.tsx    # Recruiter dashboard
│   │   └── AdminDashboard.tsx        # Admin dashboard
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts         # All type interfaces
│   ├── App.tsx              # Main app component with routing
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles with Tailwind
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── README.md                # Project documentation
```

---

## 👥 User Roles

### 🎯 Candidate
- Register and log in securely
- Create and manage profile
- Upload and manage resume (PDF/DOCX)
- Search, apply, and save jobs
- Track application status

### 🏢 Employer
- Register and log in securely
- Create and manage company profile
- Post, edit, and delete job openings
- View applications and preview resumes
- Access job analytics dashboard

### 🔍 Recruiter / Moderator
- Review job applications
- Recommend candidates to employers
- Communicate with candidates and employers

### ⚙️ Admin
- Manage users, roles, and job postings
- Approve or remove jobs and users
- Monitor platform activity and analytics

---

## 📜 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| **Dev** | `npm run dev` | Start development server with hot reload |
| **Build** | `npm run build` | Build for production |
| **Preview** | `npm run preview` | Preview production build locally |
| **Lint** | `npm run lint` | Run ESLint for code quality |

---

## 📸 Screenshots

### 🏠 Home Page
The landing page featuring job search, featured jobs, and platform statistics.

### 💼 Jobs Page
Browse all available jobs with advanced filtering options.

### 📊 Candidate Dashboard
Manage your profile, applications, and saved jobs.

### 🏢 Employer Dashboard
Post jobs, view applications, and access analytics.

### 🌙 Dark Mode
Full dark mode support for comfortable viewing.

---

## 🔌 API Endpoints (Future Backend)

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |
| POST | `/api/auth/forgot-password` | Password reset request |

### Jobs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobs` | Get all jobs |
| GET | `/api/jobs/:id` | Get job by ID |
| POST | `/api/jobs` | Create new job |
| PUT | `/api/jobs/:id` | Update job |
| DELETE | `/api/jobs/:id` | Delete job |

### Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/applications` | Get user applications |
| POST | `/api/applications` | Submit application |
| PUT | `/api/applications/:id` | Update application status |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get user profile |
| PUT | `/api/users/profile` | Update profile |
| POST | `/api/users/resume` | Upload resume |

---

## 🎨 Theme Customization

Work Zen uses a **Teal/Cyan** color theme. To customize:

### Primary Colors
```css
/* Tailwind Classes Used */
bg-teal-500, bg-teal-600, bg-teal-700
text-teal-500, text-teal-600
border-teal-500
from-teal-600 via-cyan-600 to-blue-500
```

### Dark Mode
The app automatically detects system preferences and allows manual toggle. Dark mode classes are applied throughout using Tailwind's `dark:` prefix.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

### Code Style Guidelines
- Use TypeScript for type safety
- Follow React best practices
- Use Tailwind CSS for styling
- Write meaningful commit messages
- Add comments for complex logic

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI Library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- [Lucide Icons](https://lucide.dev/) - Beautiful & consistent icons
- [React Router](https://reactrouter.com/) - Declarative routing for React

---

## 📞 Contact & Support

- **Project Name**: Work Zen
- **Version**: 1.0.0
- **Author**: Your Name
- **Email**: your.email@example.com

---

<div align="center">
  <p>Made with ❤️ and ☕ by the Work Zen Team</p>
  <p>
    <strong>WZ</strong> - Work Zen | Find Your Dream Job Today! 🚀
  </p>
</div>
