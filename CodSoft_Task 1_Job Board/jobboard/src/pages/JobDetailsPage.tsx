import { useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  MapPin, Clock, DollarSign, Building2, Globe, Users, 
  Bookmark, BookmarkCheck, Share2, ArrowLeft, CheckCircle2,
  Calendar, Briefcase, FileText, X, Upload, File
} from 'lucide-react';
import { jobs } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

interface ResumeFile {
  name: string;
  size: string;
}

export function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [uploadedResume, setUploadedResume] = useState<ResumeFile | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const job = jobs.find(j => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Job Not Found</h1>
          <Link to="/jobs" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const formatSalary = (min: number, max: number) => {
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
  };

  const handleApply = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setShowApplyModal(true);
  };

  const submitApplication = () => {
    setApplicationSubmitted(true);
    setTimeout(() => {
      setShowApplyModal(false);
      setApplicationSubmitted(false);
    }, 2000);
  };

  const similarJobs = jobs.filter(j => j.id !== job.id && j.company.id === job.company.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link 
            to="/jobs" 
            className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 mb-6 transition"
          >
            <ArrowLeft size={18} className="mr-2" />
            Back to Jobs
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex items-start space-x-6">
              <img
                src={job.company.logo}
                alt={job.company.name}
                className="w-20 h-20 rounded-2xl shadow-lg"
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{job.title}</h1>
                <div className="flex flex-wrap items-center gap-4 mt-2">
                  <span className="flex items-center text-gray-600 dark:text-gray-400">
                    <Building2 size={18} className="mr-2" />
                    {job.company.name}
                  </span>
                  <span className="flex items-center text-gray-600 dark:text-gray-400">
                    <MapPin size={18} className="mr-2" />
                    {job.location}
                  </span>
                  <span className="flex items-center text-gray-600 dark:text-gray-400">
                    <Clock size={18} className="mr-2" />
                    {job.experience}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <span className="px-4 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium capitalize">
                    {job.type.replace('-', ' ')}
                  </span>
                  <span className="flex items-center text-lg font-semibold text-gray-900 dark:text-white">
                    <DollarSign size={18} />
                    {formatSalary(job.salary.min, job.salary.max)}/year
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-xl font-medium transition ${
                  isSaved 
                    ? 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {isSaved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                <span>{isSaved ? 'Saved' : 'Save Job'}</span>
              </button>
              <button
                onClick={() => navigator.clipboard?.writeText(window.location.href)}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                <Share2 size={20} />
                <span>Share</span>
              </button>
              <button
                onClick={handleApply}
                className="flex items-center justify-center space-x-2 px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium transition shadow-lg shadow-teal-500/25"
              >
                <FileText size={20} />
                <span>Apply Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <main className="flex-1">
            {/* Job Description */}
            <section className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Job Description</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{job.description}</p>
            </section>

            {/* Requirements */}
            <section className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((req, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle2 size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-400">{req}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Skills */}
            <section className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-3">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-lg font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </main>

          {/* Sidebar */}
          <aside className="lg:w-80 flex-shrink-0 space-y-6">
            {/* Job Overview */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Job Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                    <Calendar size={20} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Posted Date</p>
                    <p className="font-medium text-gray-900 dark:text-white">{new Date(job.postedAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                    <Briefcase size={20} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Job Type</p>
                    <p className="font-medium text-gray-900 dark:text-white capitalize">{job.type.replace('-', ' ')}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                    <DollarSign size={20} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Salary</p>
                    <p className="font-medium text-gray-900 dark:text-white">{formatSalary(job.salary.min, job.salary.max)}/year</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                    <Users size={20} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Applications</p>
                    <p className="font-medium text-gray-900 dark:text-white">{job.applications} applicants</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Info */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">About the Company</h3>
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={job.company.logo}
                  alt={job.company.name}
                  className="w-14 h-14 rounded-xl"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">{job.company.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{job.company.industry}</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{job.company.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <MapPin size={16} />
                  <span>{job.company.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <Users size={16} />
                  <span>{job.company.size} employees</span>
                </div>
                {job.company.website && (
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                    <Globe size={16} />
                    <a href={job.company.website} className="text-indigo-600 dark:text-indigo-400 hover:underline">
                      Website
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Similar Jobs */}
            {similarJobs.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">More Jobs from {job.company.name}</h3>
                <div className="space-y-4">
                  {similarJobs.map((j) => (
                    <Link
                      key={j.id}
                      to={`/jobs/${j.id}`}
                      className="block p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                    >
                      <h4 className="font-medium text-gray-900 dark:text-white">{j.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{j.location}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            {applicationSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} className="text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Application Submitted!</h3>
                <p className="text-gray-600 dark:text-gray-400">You will receive a confirmation email shortly.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Apply for {job.title}</h3>
                  <button
                    onClick={() => setShowApplyModal(false)}
                    className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="mb-6">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Applying as <strong>{user?.name}</strong> ({user?.email})
                  </p>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Resume <span className="text-red-500">*</span>
                    </label>
                    
                    {uploadedResume ? (
                      <div className="border border-gray-200 dark:border-gray-600 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                              <File size={20} className="text-teal-600 dark:text-teal-400" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{uploadedResume.name}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{uploadedResume.size}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => fileInputRef.current?.click()}
                              className="text-sm text-teal-600 dark:text-teal-400 hover:underline"
                            >
                              Replace
                            </button>
                            <button
                              onClick={() => setUploadedResume(null)}
                              className="text-sm text-red-600 dark:text-red-400 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
                        onDrop={(e) => {
                          e.preventDefault();
                          setIsDragging(false);
                          const file = e.dataTransfer.files[0];
                          if (file) {
                            const size = file.size < 1024 * 1024 
                              ? (file.size / 1024).toFixed(1) + ' KB'
                              : (file.size / (1024 * 1024)).toFixed(1) + ' MB';
                            setUploadedResume({ name: file.name, size });
                          }
                        }}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                          isDragging
                            ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20'
                            : 'border-gray-300 dark:border-gray-600 hover:border-teal-400 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                        }`}
                      >
                        <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {isDragging ? 'Drop your resume here' : 'Upload your resume'}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          PDF, DOC, DOCX (Max 5MB)
                        </p>
                      </div>
                    )}
                    
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const size = file.size < 1024 * 1024 
                            ? (file.size / 1024).toFixed(1) + ' KB'
                            : (file.size / (1024 * 1024)).toFixed(1) + ' MB';
                          setUploadedResume({ name: file.name, size });
                        }
                      }}
                      className="hidden"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Cover Letter (Optional)
                    </label>
                    <textarea
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      rows={5}
                      placeholder="Tell the employer why you're a great fit for this role..."
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowApplyModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitApplication}
                    className="flex-1 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium transition"
                  >
                    Submit Application
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
