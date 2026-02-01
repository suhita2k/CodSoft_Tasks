import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, FileText, Bookmark, Bell, User, Settings,
  TrendingUp, Eye, CheckCircle2, Clock, XCircle, ChevronRight,
  MapPin, Building2, DollarSign, Upload
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockApplications, jobs } from '../data/mockData';
import { ResumeUpload } from '../components/ResumeUpload';

type TabType = 'overview' | 'applications' | 'saved' | 'profile' | 'resume';

interface ResumeData {
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
  url?: string;
}

export function CandidateDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [resume, setResume] = useState<ResumeData | null>(null);

  const applications = mockApplications;
  const savedJobs = jobs.slice(0, 3);

  const stats = [
    { label: 'Applied Jobs', value: applications.length, icon: FileText, color: 'bg-blue-500' },
    { label: 'Saved Jobs', value: savedJobs.length, icon: Bookmark, color: 'bg-purple-500' },
    { label: 'Profile Views', value: 156, icon: Eye, color: 'bg-green-500' },
    { label: 'Interviews', value: 2, icon: Briefcase, color: 'bg-orange-500' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'reviewing': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'shortlisted': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      case 'accepted': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'applied': return <Clock size={14} />;
      case 'reviewing': return <Eye size={14} />;
      case 'shortlisted': return <TrendingUp size={14} />;
      case 'accepted': return <CheckCircle2 size={14} />;
      case 'rejected': return <XCircle size={14} />;
      default: return <Clock size={14} />;
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'applications', label: 'Applications', icon: FileText },
    { id: 'saved', label: 'Saved Jobs', icon: Bookmark },
    { id: 'resume', label: 'Resume', icon: Upload },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-2xl p-8 mb-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-20 h-20 rounded-2xl border-4 border-white/20"
              />
              <div>
                <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0]}!</h1>
                <p className="text-white/80 mt-1">Your job search dashboard</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-3">
              <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition">
                <Bell size={20} />
              </button>
              <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition">
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium whitespace-nowrap transition ${
                activeTab === tab.id
                  ? 'bg-teal-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                  <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                    <stat.icon size={24} className="text-white" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Applications */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Applications</h2>
                <button
                  onClick={() => setActiveTab('applications')}
                  className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline flex items-center"
                >
                  View All <ChevronRight size={16} />
                </button>
              </div>
              <div className="space-y-4">
                {applications.slice(0, 3).map((app) => (
                  <div key={app.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <div className="flex items-center space-x-4">
                      <img
                        src={app.job?.company.logo}
                        alt={app.job?.company.name}
                        className="w-12 h-12 rounded-xl"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{app.job?.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{app.job?.company.name}</p>
                      </div>
                    </div>
                    <span className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(app.status)}`}>
                      {getStatusIcon(app.status)}
                      <span>{app.status}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Jobs */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recommended for You</h2>
                <Link to="/jobs" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline flex items-center">
                  Browse All <ChevronRight size={16} />
                </Link>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {jobs.slice(0, 4).map((job) => (
                  <Link
                    key={job.id}
                    to={`/jobs/${job.id}`}
                    className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:shadow-md transition"
                  >
                    <div className="flex items-start space-x-3">
                      <img src={job.company.logo} alt={job.company.name} className="w-10 h-10 rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 dark:text-white truncate">{job.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{job.company.name}</p>
                        <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
                          <span className="flex items-center"><MapPin size={12} className="mr-1" />{job.location}</span>
                          <span className="flex items-center"><DollarSign size={12} />{(job.salary.min / 1000).toFixed(0)}k-{(job.salary.max / 1000).toFixed(0)}k</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">My Applications</h2>
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <img
                      src={app.job?.company.logo}
                      alt={app.job?.company.name}
                      className="w-14 h-14 rounded-xl"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{app.job?.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{app.job?.company.name}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="flex items-center"><MapPin size={12} className="mr-1" />{app.job?.location}</span>
                        <span className="flex items-center"><Clock size={12} className="mr-1" />Applied {app.appliedAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 flex items-center space-x-3">
                    <span className={`flex items-center space-x-1 px-4 py-2 rounded-full text-sm font-medium capitalize ${getStatusColor(app.status)}`}>
                      {getStatusIcon(app.status)}
                      <span>{app.status}</span>
                    </span>
                    <Link
                      to={`/jobs/${app.jobId}`}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition"
                    >
                      View Job
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Saved Jobs Tab */}
        {activeTab === 'saved' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Saved Jobs</h2>
            <div className="space-y-4">
              {savedJobs.map((job) => (
                <div key={job.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <img
                      src={job.company.logo}
                      alt={job.company.name}
                      className="w-14 h-14 rounded-xl"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <Building2 size={14} className="text-gray-400" />
                        <span className="text-sm text-gray-500 dark:text-gray-400">{job.company.name}</span>
                      </div>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="flex items-center"><MapPin size={12} className="mr-1" />{job.location}</span>
                        <span className="flex items-center"><DollarSign size={12} />{(job.salary.min / 1000).toFixed(0)}k-{(job.salary.max / 1000).toFixed(0)}k</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 flex items-center space-x-3">
                    <button className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition">
                      <Bookmark size={20} className="fill-current" />
                    </button>
                    <Link
                      to={`/jobs/${job.id}`}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition"
                    >
                      Apply Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resume Tab */}
        {activeTab === 'resume' && (
          <div className="space-y-6">
            {/* Resume Upload Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">My Resume</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Upload your resume to apply for jobs faster
                  </p>
                </div>
                {resume && (
                  <span className="flex items-center space-x-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium">
                    <CheckCircle2 size={14} />
                    <span>Active</span>
                  </span>
                )}
              </div>
              
              <ResumeUpload
                currentResume={resume}
                onUpload={(data) => setResume(data)}
                onDelete={() => setResume(null)}
              />
            </div>

            {/* Resume Tips */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Resume Tips
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
                  <div className="w-8 h-8 bg-teal-100 dark:bg-teal-900/50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={16} className="text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">Keep it concise</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Aim for 1-2 pages maximum. Focus on relevant experience.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">Use keywords</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Include industry-specific keywords from job descriptions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                  <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={16} className="text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">Quantify achievements</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Use numbers to demonstrate your impact and results.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                  <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={16} className="text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">Update regularly</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Keep your resume current with latest skills and experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume History */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Resume History
              </h3>
              <div className="space-y-3">
                {resume ? (
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                        <FileText size={18} className="text-teal-600 dark:text-teal-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white text-sm">{resume.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Uploaded on {new Date(resume.uploadedAt).toLocaleDateString()} • {resume.size}
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded text-xs font-medium">
                      Current
                    </span>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText size={40} className="mx-auto text-gray-300 dark:text-gray-600 mb-3" />
                    <p className="text-gray-500 dark:text-gray-400">No resume uploaded yet</p>
                    <p className="text-sm text-gray-400 dark:text-gray-500">Upload your resume above to get started</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Profile Settings</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue={user?.name}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                <input
                  type="tel"
                  defaultValue={user?.phone || ''}
                  placeholder="+1 (555) 123-4567"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Location</label>
                <input
                  type="text"
                  defaultValue={user?.location || ''}
                  placeholder="San Francisco, CA"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bio</label>
                <textarea
                  rows={4}
                  defaultValue={user?.bio || ''}
                  placeholder="Tell us about yourself..."
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Skills</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {user?.skills?.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Add a skill..."
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition">
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
