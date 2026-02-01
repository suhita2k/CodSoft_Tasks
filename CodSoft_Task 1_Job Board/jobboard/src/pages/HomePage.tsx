import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Briefcase, Users, Building2, TrendingUp, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { jobs, companies } from '../data/mockData';
import { JobCard } from '../components/JobCard';

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/jobs?q=${searchQuery}&location=${location}`);
  };

  const stats = [
    { label: 'Active Jobs', value: '10K+', icon: Briefcase },
    { label: 'Companies', value: '2.5K+', icon: Building2 },
    { label: 'Job Seekers', value: '50K+', icon: Users },
    { label: 'Success Rate', value: '95%', icon: TrendingUp },
  ];

  const featuredJobs = jobs.slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-500 dark:from-teal-900 dark:via-cyan-900 dark:to-blue-900">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full text-white text-sm font-medium mb-6">
              🚀 Over 10,000+ jobs available now
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Find Your <span className="text-yellow-300">Dream Job</span>
              <br />With Work Zen
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
              Connect with top employers and discover opportunities that match your skills and aspirations. Your next career move starts here.
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-3 shadow-2xl flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Job title, keywords, or company"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="City, state, or 'Remote'"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition shadow-lg shadow-teal-500/50 flex items-center justify-center space-x-2"
                >
                  <Search size={20} />
                  <span>Search Jobs</span>
                </button>
              </div>
            </form>

            {/* Popular Searches */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <span className="text-white/60 text-sm">Popular:</span>
              {['React Developer', 'Product Manager', 'Data Scientist', 'UX Designer'].map((term) => (
                <Link
                  key={term}
                  to={`/jobs?q=${term}`}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-full text-white text-sm transition"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 -mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-xl mb-3">
                  <stat.icon size={24} />
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-gray-500 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured Jobs</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Discover opportunities from top companies</p>
            </div>
            <Link
              to="/jobs"
              className="flex items-center space-x-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium transition"
            >
              <span>View All Jobs</span>
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Top Companies Hiring</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Join industry leaders and innovative startups</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {companies.map((company) => (
              <Link
                key={company.id}
                to={`/companies/${company.id}`}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 text-center hover:shadow-lg transition group"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-16 h-16 rounded-xl mx-auto mb-4 group-hover:scale-110 transition"
                />
                <h3 className="font-semibold text-gray-900 dark:text-white">{company.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{company.industry}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Why Choose Work Zen?</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Everything you need for your job search</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Easy Application',
                description: 'Apply to multiple jobs with just one click using your saved profile and resume.',
                icon: CheckCircle2,
              },
              {
                title: 'Real-time Tracking',
                description: 'Track your application status in real-time and never miss an update.',
                icon: TrendingUp,
              },
              {
                title: 'Top Companies',
                description: 'Access exclusive job listings from the best companies in every industry.',
                icon: Star,
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center border border-gray-200 dark:border-gray-700 hover:shadow-xl transition"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-2xl mb-4">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-800 dark:to-cyan-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Join thousands of professionals who found their dream job through Work Zen
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-4 bg-white text-teal-600 font-semibold rounded-xl hover:bg-gray-100 transition shadow-xl"
            >
              Create Free Account
            </Link>
            <Link
              to="/jobs"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">WZ</span>
                </div>
                <span className="text-xl font-bold text-white">Work Zen</span>
              </div>
              <p className="text-sm">
                Connecting talent with opportunity. Your career journey starts here.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">For Job Seekers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/jobs" className="hover:text-white transition">Browse Jobs</Link></li>
                <li><Link to="/companies" className="hover:text-white transition">Companies</Link></li>
                <li><Link to="/register" className="hover:text-white transition">Create Account</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">For Employers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/register" className="hover:text-white transition">Post a Job</Link></li>
                <li><Link to="/register" className="hover:text-white transition">Find Candidates</Link></li>
                <li><Link to="/register" className="hover:text-white transition">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 Work Zen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
