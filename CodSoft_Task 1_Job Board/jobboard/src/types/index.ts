export type UserRole = 'candidate' | 'employer' | 'recruiter' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  experience?: string;
  resume?: string;
  company?: Company;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  description?: string;
  website?: string;
  location?: string;
  size?: string;
  industry?: string;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  description: string;
  requirements: string[];
  skills: string[];
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote' | 'internship';
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  experience: string;
  postedAt: string;
  deadline?: string;
  status: 'active' | 'closed' | 'pending';
  views: number;
  applications: number;
  employerId: string;
}

export interface Application {
  id: string;
  jobId: string;
  job?: Job;
  candidateId: string;
  candidate?: User;
  resume: string;
  coverLetter?: string;
  status: 'applied' | 'reviewing' | 'shortlisted' | 'accepted' | 'rejected';
  appliedAt: string;
  updatedAt: string;
}

export interface SavedJob {
  id: string;
  jobId: string;
  userId: string;
  savedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}
