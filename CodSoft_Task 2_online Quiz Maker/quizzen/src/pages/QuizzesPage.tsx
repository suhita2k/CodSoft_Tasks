import { useEffect, useState } from 'react';
import { Quiz, QuizCategory, EngineeringBranch, QUIZ_CATEGORIES, ENGINEERING_BRANCHES } from '@/types';
import { getQuizzes, initializeSampleData } from '@/utils/storage';

interface QuizzesPageProps {
  onNavigate: (page: string, data?: Record<string, string>) => void;
}

export function QuizzesPage({ onNavigate }: QuizzesPageProps) {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<QuizCategory | 'All'>('All');
  const [branchFilter, setBranchFilter] = useState<EngineeringBranch | 'All'>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeSampleData();
    const allQuizzes = getQuizzes();
    setQuizzes(allQuizzes);
    setLoading(false);
  }, []);

  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchesSearch =
      quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quiz.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quiz.creatorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (quiz.subject && quiz.subject.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = categoryFilter === 'All' || quiz.category === categoryFilter || (!quiz.category && categoryFilter === 'General');

    const matchesBranch = branchFilter === 'All' || quiz.branch === branchFilter;

    return matchesSearch && matchesCategory && matchesBranch;
  });

  const engineeringQuizzes = quizzes.filter(q => q.category === 'Engineering');

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getBranchInfo = (branch?: EngineeringBranch) => {
    return ENGINEERING_BRANCHES.find(b => b.value === branch);
  };

  const getCategoryInfo = (category?: QuizCategory) => {
    return QUIZ_CATEGORIES.find(c => c.value === category) || QUIZ_CATEGORIES[0];
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Quizzes</h1>
            <p className="text-gray-600">
              {filteredQuizzes.length} quiz{filteredQuizzes.length !== 1 ? 'zes' : ''} available
              {categoryFilter !== 'All' && ` in ${categoryFilter}`}
              {branchFilter !== 'All' && ` - ${branchFilter}`}
            </p>
          </div>

          {/* Search */}
          <div className="w-full md:w-80">
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search quizzes..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
              />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-gray-700">Filter by:</span>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => { setCategoryFilter('All'); setBranchFilter('All'); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  categoryFilter === 'All'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {QUIZ_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => { 
                    setCategoryFilter(cat.value); 
                    if (cat.value !== 'Engineering') setBranchFilter('All');
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                    categoryFilter === cat.value
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span className="hidden sm:inline">{cat.label}</span>
                  <span className="sm:hidden">{cat.value}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Engineering Branch Filter */}
          {categoryFilter === 'Engineering' && (
            <div className="mt-4 pt-4 border-t border-gray-100 animate-fade-in">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-gray-700">Branch:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setBranchFilter('All')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      branchFilter === 'All'
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    All Branches
                  </button>
                  {ENGINEERING_BRANCHES.map((branch) => {
                    const count = engineeringQuizzes.filter(q => q.branch === branch.value).length;
                    return (
                      <button
                        key={branch.value}
                        onClick={() => setBranchFilter(branch.value)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                          branchFilter === branch.value
                            ? `bg-gradient-to-r ${branch.color} text-white shadow-md`
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <span>{branch.icon}</span>
                        <span>{branch.value}</span>
                        <span className={`text-xs ${branchFilter === branch.value ? 'text-white/80' : 'text-gray-400'}`}>
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quizzes Grid */}
        {filteredQuizzes.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex w-20 h-20 bg-gray-100 rounded-full items-center justify-center mb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No quizzes found</h2>
            <p className="text-gray-600">
              {searchTerm || categoryFilter !== 'All' ? 'Try adjusting your filters' : 'Be the first to create a quiz!'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuizzes.map((quiz) => {
              const branchInfo = getBranchInfo(quiz.branch);
              const categoryInfo = getCategoryInfo(quiz.category);
              const isEngineering = quiz.category === 'Engineering';

              return (
                <div
                  key={quiz.id}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden group"
                >
                  {/* Card Header */}
                  <div className={`h-36 relative ${
                    isEngineering && branchInfo 
                      ? `bg-gradient-to-br ${branchInfo.color}` 
                      : 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500'
                  }`}>
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="absolute inset-0 p-5 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex flex-wrap gap-2">
                          {/* Category Badge */}
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full">
                            <span>{categoryInfo.icon}</span>
                            <span>{quiz.category || 'General'}</span>
                          </span>
                          
                          {/* Branch Badge for Engineering */}
                          {isEngineering && branchInfo && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/30 backdrop-blur-sm text-white text-xs rounded-full font-medium">
                              <span>{branchInfo.icon}</span>
                              <span>{branchInfo.value}</span>
                            </span>
                          )}
                        </div>
                        
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {quiz.questions.length}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white line-clamp-2">{quiz.title}</h3>
                        {quiz.subject && (
                          <p className="text-white/80 text-sm mt-1">{quiz.subject}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 min-h-[40px]">
                      {quiz.description}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          isEngineering && branchInfo 
                            ? `bg-gradient-to-br ${branchInfo.color}` 
                            : 'bg-gradient-to-br from-indigo-500 to-purple-500'
                        }`}>
                          <span className="text-white text-xs font-medium">
                            {quiz.creatorName.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span>{quiz.creatorName}</span>
                      </div>
                      <span>{formatDate(quiz.createdAt)}</span>
                    </div>

                    <button
                      onClick={() => onNavigate('take-quiz', { quizId: quiz.id })}
                      className={`w-full py-3 text-white font-medium rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 ${
                        isEngineering && branchInfo 
                          ? `bg-gradient-to-r ${branchInfo.color} hover:shadow-lg` 
                          : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-200'
                      }`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Start Quiz
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
