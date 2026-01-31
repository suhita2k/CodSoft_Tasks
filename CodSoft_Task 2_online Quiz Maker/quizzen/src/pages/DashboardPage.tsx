import { useEffect, useState } from 'react';
import { Quiz, ENGINEERING_BRANCHES } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { getUserQuizzes, deleteQuiz } from '@/utils/storage';

interface DashboardPageProps {
  onNavigate: (page: string, data?: Record<string, string>) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { user, isAuthenticated } = useAuth();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      const userQuizzes = getUserQuizzes(user.id);
      setQuizzes(userQuizzes);
    }
    setLoading(false);
  }, [user]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <div className="inline-flex w-20 h-20 bg-indigo-100 rounded-full items-center justify-center mb-6">
            <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Authentication Required</h2>
          <p className="text-gray-600 mb-6">Please sign in to view your dashboard</p>
          <button
            onClick={() => onNavigate('login')}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  const handleDelete = (quizId: string) => {
    deleteQuiz(quizId);
    setQuizzes(quizzes.filter((q) => q.id !== quizId));
    setDeleteConfirm(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getBranchInfo = (branch?: string) => {
    return ENGINEERING_BRANCHES.find(b => b.value === branch);
  };

  const engineeringQuizzes = quizzes.filter(q => q.category === 'Engineering');

  return (
    <div className="min-h-[calc(100vh-64px)] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Quizzes</h1>
            <p className="text-gray-600">
              Welcome back, <span className="font-medium text-indigo-600">{user?.username}</span>! Manage your quizzes here.
            </p>
          </div>
          <button
            onClick={() => onNavigate('create')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create New Quiz
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{quizzes.length}</p>
                <p className="text-sm text-gray-500">Total Quizzes</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <span className="text-xl">🔧</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{engineeringQuizzes.length}</p>
                <p className="text-sm text-gray-500">Engineering</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {quizzes.reduce((acc, q) => acc + q.questions.length, 0)}
                </p>
                <p className="text-sm text-gray-500">Total Questions</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {quizzes.length > 0 ? formatDate(quizzes[0].createdAt) : 'N/A'}
                </p>
                <p className="text-sm text-gray-500">Last Created</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quizzes List */}
        {quizzes.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="inline-flex w-20 h-20 bg-gray-100 rounded-full items-center justify-center mb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No quizzes yet</h2>
            <p className="text-gray-600 mb-6">Create your first quiz and start sharing knowledge!</p>
            <button
              onClick={() => onNavigate('create')}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg"
            >
              Create Your First Quiz
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Quiz</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 hidden sm:table-cell">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 hidden md:table-cell">Questions</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 hidden lg:table-cell">Created</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {quizzes.map((quiz) => {
                    const isEngineering = quiz.category === 'Engineering';
                    const branchInfo = getBranchInfo(quiz.branch);
                    
                    return (
                      <tr key={quiz.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <h3 className="font-medium text-gray-900">{quiz.title}</h3>
                            <p className="text-sm text-gray-500 line-clamp-1">{quiz.description}</p>
                            {quiz.subject && (
                              <span className="text-xs text-indigo-600 mt-1 inline-block">{quiz.subject}</span>
                            )}
                            <div className="sm:hidden mt-2 flex flex-wrap gap-2 text-xs">
                              {isEngineering && branchInfo && (
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r ${branchInfo.color} text-white rounded-full`}>
                                  <span>{branchInfo.icon}</span>
                                  <span>{branchInfo.value}</span>
                                </span>
                              )}
                              <span className="text-gray-500">{quiz.questions.length} questions</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden sm:table-cell">
                          {isEngineering && branchInfo ? (
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r ${branchInfo.color} text-white text-xs rounded-full font-medium`}>
                              <span>{branchInfo.icon}</span>
                              <span>{branchInfo.value}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                              <span>📚</span>
                              <span>{quiz.category || 'General'}</span>
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell">
                          <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                            {quiz.questions.length}
                          </span>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell text-sm text-gray-500">
                          {formatDate(quiz.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => onNavigate('take-quiz', { quizId: quiz.id })}
                              className={`p-2 rounded-lg transition-colors ${
                                isEngineering && branchInfo 
                                  ? 'text-indigo-600 hover:bg-indigo-50' 
                                  : 'text-indigo-600 hover:bg-indigo-50'
                              }`}
                              title="Take Quiz"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(quiz.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Quiz"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Branch Stats for Engineering Quizzes */}
        {engineeringQuizzes.length > 0 && (
          <div className="mt-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Your Engineering Quizzes by Branch</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {ENGINEERING_BRANCHES.map((branch) => {
                const count = engineeringQuizzes.filter(q => q.branch === branch.value).length;
                return (
                  <div key={branch.value} className={`p-4 rounded-xl bg-white/10 text-center ${count > 0 ? '' : 'opacity-50'}`}>
                    <span className="text-2xl block mb-1">{branch.icon}</span>
                    <span className="text-white font-bold block">{branch.value}</span>
                    <span className="text-white/60 text-sm">{count} quiz{count !== 1 ? 'zes' : ''}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className="inline-flex w-16 h-16 bg-red-100 rounded-full items-center justify-center mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Quiz?</h3>
              <p className="text-gray-600">
                This action cannot be undone. Are you sure you want to delete this quiz?
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 py-3 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
