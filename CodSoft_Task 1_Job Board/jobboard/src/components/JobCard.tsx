import { Link } from 'react-router-dom';
import { Job } from '../types';
import { MapPin, Clock, DollarSign, Bookmark, BookmarkCheck, Building2 } from 'lucide-react';
import { useState } from 'react';

interface JobCardProps {
  job: Job;
  showActions?: boolean;
}

export function JobCard({ job, showActions = true }: JobCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const formatSalary = (min: number, max: number) => {
    const formatNum = (n: number) => {
      if (n >= 1000) return `${(n / 1000).toFixed(0)}k`;
      return n.toString();
    };
    return `$${formatNum(min)} - $${formatNum(max)}`;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'full-time': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'part-time': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'contract': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      case 'remote': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      case 'internship': return 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const timeAgo = (date: string) => {
    const days = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  };

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl hover:border-teal-300 dark:hover:border-teal-600 transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          <img
            src={job.company.logo}
            alt={job.company.name}
            className="w-14 h-14 rounded-xl object-cover shadow-md"
          />
          <div className="flex-1">
            <Link 
              to={`/jobs/${job.id}`}
              className="text-lg font-semibold text-gray-900 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 transition"
            >
              {job.title}
            </Link>
            <div className="flex items-center space-x-2 mt-1">
              <Building2 size={14} className="text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">{job.company.name}</span>
            </div>
          </div>
        </div>
        {showActions && (
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`p-2 rounded-lg transition ${
              isSaved 
                ? 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400' 
                : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {isSaved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getTypeColor(job.type)}`}>
          {job.type.replace('-', ' ')}
        </span>
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
          <MapPin size={14} className="mr-1" />
          {job.location}
        </div>
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
          <DollarSign size={14} className="mr-1" />
          {formatSalary(job.salary.min, job.salary.max)}
        </div>
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
          <Clock size={14} className="mr-1" />
          {job.experience}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {job.skills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md text-xs"
          >
            {skill}
          </span>
        ))}
        {job.skills.length > 4 && (
          <span className="px-2 py-1 text-gray-500 dark:text-gray-400 text-xs">
            +{job.skills.length - 4} more
          </span>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Posted {timeAgo(job.postedAt)}
        </span>
        <Link
          to={`/jobs/${job.id}`}
          className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition shadow-lg shadow-teal-500/25 opacity-0 group-hover:opacity-100"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
