import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Users, Globe, Briefcase } from 'lucide-react';
import { companies, jobs } from '../data/mockData';

export function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCompanies = companies.filter((company) =>
    !searchQuery || 
    company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    company.industry?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getJobCount = (companyId: string) => 
    jobs.filter(j => j.company.id === companyId).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-800 dark:to-cyan-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Explore Top Companies</h1>
          <p className="text-xl text-white/80 mb-8">Discover great places to work and find your next opportunity</p>
          
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search companies by name or industry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Companies Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {filteredCompanies.length} Companies
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <div
              key={company.id}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition group"
            >
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-16 h-16 rounded-xl shadow-md group-hover:scale-105 transition"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition">
                    {company.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{company.industry}</p>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                {company.description}
              </p>

              <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <div className="flex items-center space-x-2">
                  <MapPin size={14} />
                  <span>{company.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users size={14} />
                  <span>{company.size} employees</span>
                </div>
                {company.website && (
                  <div className="flex items-center space-x-2">
                    <Globe size={14} />
                    <a 
                      href={company.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-teal-600 dark:text-teal-400 hover:underline"
                    >
                      Website
                    </a>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                  <Briefcase size={16} />
                  <span className="text-sm font-medium">{getJobCount(company.id)} open jobs</span>
                </div>
                <Link
                  to={`/jobs?company=${company.name}`}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition"
                >
                  View Jobs
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏢</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No companies found</h3>
            <p className="text-gray-600 dark:text-gray-400">Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
