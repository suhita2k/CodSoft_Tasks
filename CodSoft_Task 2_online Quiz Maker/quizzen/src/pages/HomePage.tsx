import { useEffect, useState } from 'react';
import { Quiz, ENGINEERING_BRANCHES } from '@/types';
import { getQuizzes, initializeSampleData } from '@/utils/storage';
import { useAuth } from '@/context/AuthContext';

interface HomePageProps {
  onNavigate: (page: string, data?: Record<string, string>) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { isAuthenticated } = useAuth();
  const [featuredQuizzes, setFeaturedQuizzes] = useState<Quiz[]>([]);
  const [engineeringQuizzes, setEngineeringQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    initializeSampleData();
    const quizzes = getQuizzes();
    setFeaturedQuizzes(quizzes.filter(q => q.category !== 'Engineering').slice(0, 3));
    setEngineeringQuizzes(quizzes.filter(q => q.category === 'Engineering').slice(0, 5));
  }, []);

  const getBranchInfo = (branch?: string) => {
    return ENGINEERING_BRANCHES.find(b => b.value === branch);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-purple-600/5 to-pink-600/10" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-6">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              Create & Take Quizzes Online
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Learn Smarter with
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Quiz Zen</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Create engaging quizzes, challenge your friends, and track your learning progress. 
              The ultimate platform for educators, students, and curious minds.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <button
                  onClick={() => onNavigate('create')}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300 transition-all transform hover:-translate-y-0.5"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Create a Quiz
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('register')}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300 transition-all transform hover:-translate-y-0.5"
                >
                  Get Started Free
                </button>
              )}
              <button
                onClick={() => onNavigate('quizzes')}
                className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl shadow-md border border-gray-200 hover:shadow-lg hover:border-indigo-200 transition-all transform hover:-translate-y-0.5"
              >
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Browse Quizzes
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Quizzes Section */}
      {engineeringQuizzes.length > 0 && (
        <section className="py-20 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm font-medium mb-4">
                  <span>🔧</span>
                  <span>Engineering</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Engineering Quizzes</h2>
                <p className="text-gray-400">Master your engineering subjects with specialized quizzes</p>
              </div>
              <button
                onClick={() => onNavigate('quizzes')}
                className="text-indigo-400 font-medium flex items-center gap-1 hover:gap-2 transition-all"
              >
                View All
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Branch Quick Links */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-10">
              {ENGINEERING_BRANCHES.map((branch) => (
                <button
                  key={branch.value}
                  onClick={() => onNavigate('quizzes')}
                  className={`p-4 rounded-xl bg-gradient-to-br ${branch.color} text-white text-center transition-all hover:scale-105 hover:shadow-lg group`}
                >
                  <span className="text-3xl block mb-2 group-hover:scale-110 transition-transform">{branch.icon}</span>
                  <span className="font-bold block">{branch.value}</span>
                  <span className="text-xs text-white/70 block">{branch.label.split(' ').slice(0, 2).join(' ')}</span>
                </button>
              ))}
            </div>

            {/* Engineering Quiz Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {engineeringQuizzes.slice(0, 3).map((quiz) => {
                const branchInfo = getBranchInfo(quiz.branch);
                return (
                  <div
                    key={quiz.id}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden group hover:bg-white/15 transition-all"
                  >
                    <div className={`h-28 bg-gradient-to-br ${branchInfo?.color || 'from-indigo-500 to-purple-500'} relative`}>
                      <div className="absolute inset-0 flex items-center justify-between p-4">
                        <div>
                          <span className="text-3xl">{branchInfo?.icon}</span>
                          <span className="text-white font-bold text-xl ml-2">{quiz.branch}</span>
                        </div>
                        <span className="px-3 py-1 bg-white/20 text-white text-sm rounded-full">
                          {quiz.questions.length} Q
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                        {quiz.title}
                      </h3>
                      {quiz.subject && (
                        <p className="text-indigo-300 text-sm mb-2">{quiz.subject}</p>
                      )}
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{quiz.description}</p>
                      <button
                        onClick={() => onNavigate('take-quiz', { quizId: quiz.id })}
                        className={`w-full py-2.5 bg-gradient-to-r ${branchInfo?.color || 'from-indigo-500 to-purple-500'} text-white font-medium rounded-lg hover:shadow-lg transition-all`}
                      >
                        Start Quiz
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Create Amazing Quizzes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Powerful features that make quiz creation and learning enjoyable
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Easy Quiz Creation</h3>
              <p className="text-gray-600">
                Create beautiful quizzes in minutes with our intuitive editor. Add multiple-choice questions with ease.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Instant Results</h3>
              <p className="text-gray-600">
                Get immediate feedback with detailed score breakdowns and see which answers were correct.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
              <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Mobile Friendly</h3>
              <p className="text-gray-600">
                Take quizzes anywhere, anytime. Our platform works perfectly on all devices.
              </p>
            </div>
          </div>

          {/* Engineering Feature Highlight */}
          <div className="mt-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4">
                  <span>🎓</span>
                  <span>New Feature</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Engineering Quiz Module</h3>
                <p className="text-indigo-100 mb-6">
                  Specialized quizzes for engineering students across 5 major branches: CSE, ECE, EEE, Mechanical, and Civil Engineering. Each quiz is categorized by subject for focused learning.
                </p>
                <button
                  onClick={() => onNavigate('quizzes')}
                  className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:shadow-lg transition-all"
                >
                  Explore Engineering Quizzes
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {ENGINEERING_BRANCHES.slice(0, 6).map((branch) => (
                  <div key={branch.value} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <span className="text-2xl block mb-1">{branch.icon}</span>
                    <span className="text-sm font-medium">{branch.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Quizzes Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Quizzes</h2>
              <p className="text-gray-600">Start learning with these popular quizzes</p>
            </div>
            <button
              onClick={() => onNavigate('quizzes')}
              className="text-indigo-600 font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              View All
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden group"
              >
                <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 relative">
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">
                      {quiz.questions.length} Questions
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {quiz.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{quiz.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">By {quiz.creatorName}</span>
                    <button
                      onClick={() => onNavigate('take-quiz', { quizId: quiz.id })}
                      className="px-4 py-2 bg-indigo-50 text-indigo-600 font-medium rounded-lg hover:bg-indigo-100 transition-colors"
                    >
                      Start Quiz
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Create Your First Quiz?
          </h2>
          <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of educators and learners who use Quiz Zen to create and share knowledge.
          </p>
          {isAuthenticated ? (
            <button
              onClick={() => onNavigate('create')}
              className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Create Your Quiz Now
            </button>
          ) : (
            <button
              onClick={() => onNavigate('register')}
              className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Sign Up for Free
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
