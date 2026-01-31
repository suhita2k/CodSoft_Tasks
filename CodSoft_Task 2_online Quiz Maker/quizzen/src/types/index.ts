export interface User {
  id: string;
  username: string;
  email: string;
  password: string; // In real app, this would be hashed
  createdAt: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number; // Index of correct option
}

export type QuizCategory = 'General' | 'Engineering' | 'Science' | 'History' | 'Other';

export type EngineeringBranch = 
  | 'CSE'    // Computer Science Engineering
  | 'ECE'    // Electronics & Communication Engineering
  | 'EEE'    // Electrical Engineering
  | 'MECH'   // Mechanical Engineering
  | 'CIVIL'; // Civil Engineering

export const ENGINEERING_BRANCHES: { value: EngineeringBranch; label: string; icon: string; color: string }[] = [
  { value: 'CSE', label: 'Computer Science Engineering', icon: '💻', color: 'from-blue-500 to-cyan-500' },
  { value: 'ECE', label: 'Electronics & Communication', icon: '📡', color: 'from-purple-500 to-pink-500' },
  { value: 'EEE', label: 'Electrical Engineering', icon: '⚡', color: 'from-yellow-500 to-orange-500' },
  { value: 'MECH', label: 'Mechanical Engineering', icon: '⚙️', color: 'from-gray-500 to-slate-600' },
  { value: 'CIVIL', label: 'Civil Engineering', icon: '🏗️', color: 'from-green-500 to-emerald-500' },
];

export const QUIZ_CATEGORIES: { value: QuizCategory; label: string; icon: string }[] = [
  { value: 'General', label: 'General Knowledge', icon: '📚' },
  { value: 'Engineering', label: 'Engineering', icon: '🔧' },
  { value: 'Science', label: 'Science', icon: '🔬' },
  { value: 'History', label: 'History', icon: '📜' },
  { value: 'Other', label: 'Other', icon: '✨' },
];

export interface Quiz {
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

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string | null;
  answers: number[];
  score: number;
  totalQuestions: number;
  completedAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (username: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}
