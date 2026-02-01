import { useState } from 'react';
import { 
  Users, Briefcase, MessageSquare, TrendingUp, Settings, Bell,
  Search, Star, CheckCircle2, Send, Clock, Eye
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { jobs, mockUsers, mockApplications } from '../data/mockData';

type TabType = 'overview' | 'candidates' | 'jobs' | 'messages';

export function RecruiterDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const candidates = mockUsers.filter(u => u.role === 'candidate');
  const applications = mockApplications;

  const stats = [
    { label: 'Candidates Pool', value: '1,245', icon: Users, color: 'bg-blue-500' },
    { label: 'Active Jobs', value: jobs.length, icon: Briefcase, color: 'bg-green-500' },
    { label: 'Placements', value: 28, icon: CheckCircle2, color: 'bg-purple-500' },
    { label: 'Messages', value: 156, icon: MessageSquare, color: 'bg-orange-500' },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'candidates', label: 'Candidates', icon: Users },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-8 mb-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-20 h-20 rounded-2xl border-4 border-white/20"
              />
              <div>
                <h1 className="text-2xl font-bold">Recruiter Dashboard</h1>
                <p className="text-white/80 mt-1">Welcome back, {user?.name}</p>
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
                  ? 'bg-orange-500 text-white'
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

            {/* Recent Activity */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Top Candidates</h3>
                <div className="space-y-4">
                  {candidates.slice(0, 3).map((candidate) => (
                    <div key={candidate.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <img src={candidate.avatar} alt={candidate.name} className="w-10 h-10 rounded-full" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{candidate.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{candidate.skills?.slice(0, 2).join(', ')}</p>
                        </div>
                      </div>
                      <button className="p-2 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg">
                        <Star size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Recommendations</h3>
                <div className="space-y-4">
                  {applications.slice(0, 3).map((app) => (
                    <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{app.candidate?.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">→ {app.job?.title}</p>
                      </div>
                      <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-medium">
                        Recommended
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Candidates Tab */}
        {activeTab === 'candidates' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Candidate Pool</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search candidates..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
            <div className="space-y-4">
              {[...candidates, ...candidates, ...candidates].map((candidate, index) => (
                <div key={`${candidate.id}-${index}`} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <img src={candidate.avatar} alt={candidate.name} className="w-14 h-14 rounded-full" />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{candidate.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{candidate.location}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {candidate.skills?.slice(0, 3).map((skill) => (
                          <span key={skill} className="px-2 py-0.5 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 flex items-center space-x-2">
                    <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition">
                      Recommend
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg">
                      <Eye size={18} />
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg">
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Available Jobs</h2>
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <img src={job.company.logo} alt={job.company.name} className="w-14 h-14 rounded-xl" />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{job.company.name} • {job.location}</p>
                      <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500 dark:text-gray-400">
                        <span className="flex items-center"><Clock size={12} className="mr-1" />Posted {job.postedAt}</span>
                        <span>{job.applications} applications</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 flex items-center space-x-2">
                    <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition">
                      Find Candidates
                    </button>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Messages</h2>
            <div className="space-y-4">
              {candidates.map((candidate) => (
                <div key={candidate.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img src={candidate.avatar} alt={candidate.name} className="w-12 h-12 rounded-full" />
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">{candidate.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                        Thanks for the job recommendation! I'm very interested...
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 dark:text-gray-400">2m ago</p>
                    <span className="inline-block mt-1 w-2 h-2 bg-orange-500 rounded-full"></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
