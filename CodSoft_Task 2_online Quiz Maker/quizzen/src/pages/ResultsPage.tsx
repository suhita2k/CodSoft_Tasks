import { useEffect, useState } from 'react';
import { Quiz, ENGINEERING_BRANCHES } from '@/types';
import { getQuizById, saveAttempt } from '@/utils/storage';
import { useAuth } from '@/context/AuthContext';

interface ResultsPageProps {
  quizId: string;
  answers: number[];
  onNavigate: (page: string, data?: Record<string, string>) => void;
}

export function ResultsPage({ quizId, answers, onNavigate }: ResultsPageProps) {
  const { user } = useAuth();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundQuiz = getQuizById(quizId);
    if (foundQuiz) {
      setQuiz(foundQuiz);
      
      // Calculate score
      const score = foundQuiz.questions.reduce((acc, q, index) => {
        return acc + (q.correctAnswer === answers[index] ? 1 : 0);
      }, 0);

      // Save attempt
      saveAttempt({
        quizId: foundQuiz.id,
        userId: user?.id || null,
        answers,
        score,
        totalQuestions: foundQuiz.questions.length,
      });
    }
    setLoading(false);
  }, [quizId, answers, user]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Quiz Not Found</h2>
          <button
            onClick={() => onNavigate('quizzes')}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg"
          >
            Browse Quizzes
          </button>
        </div>
      </div>
    );
  }

  const score = quiz.questions.reduce((acc, q, index) => {
    return acc + (q.correctAnswer === answers[index] ? 1 : 0);
  }, 0);
  const totalQuestions = quiz.questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  const getGradeInfo = () => {
    if (percentage >= 90) return { grade: 'A+', color: 'from-green-500 to-emerald-500', message: 'Outstanding!' };
    if (percentage >= 80) return { grade: 'A', color: 'from-green-500 to-emerald-500', message: 'Excellent!' };
    if (percentage >= 70) return { grade: 'B', color: 'from-blue-500 to-indigo-500', message: 'Good job!' };
    if (percentage >= 60) return { grade: 'C', color: 'from-yellow-500 to-orange-500', message: 'Not bad!' };
    if (percentage >= 50) return { grade: 'D', color: 'from-orange-500 to-red-500', message: 'Keep practicing!' };
    return { grade: 'F', color: 'from-red-500 to-pink-500', message: 'Try again!' };
  };

  const gradeInfo = getGradeInfo();
  const isEngineering = quiz.category === 'Engineering';
  const branchInfo = isEngineering ? ENGINEERING_BRANCHES.find(b => b.value === quiz.branch) : null;

  return (
    <div className="min-h-[calc(100vh-64px)] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Results Summary */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
          <div className={`bg-gradient-to-r ${gradeInfo.color} p-8 text-center text-white`}>
            <h1 className="text-2xl font-bold mb-2">Quiz Completed!</h1>
            <p className="opacity-90">{quiz.title}</p>
            
            {/* Engineering Quiz Info */}
            {isEngineering && branchInfo && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                  <span className="text-lg">{branchInfo.icon}</span>
                  <span className="font-medium">{branchInfo.label}</span>
                </span>
                {quiz.subject && (
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span className="font-medium">{quiz.subject}</span>
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              {/* Score Circle */}
              <div className="md:col-span-1">
                <div className="relative inline-flex">
                  <svg className="w-36 h-36 transform -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="64"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                    />
                    <circle
                      cx="72"
                      cy="72"
                      r="64"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={`${(percentage / 100) * 402} 402`}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-4xl font-bold text-gray-900">{percentage}%</span>
                    <span className="text-sm text-gray-500">Score</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="md:col-span-2 grid grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-2xl font-bold">{score}</span>
                  </div>
                  <p className="text-green-700 text-sm font-medium">Correct Answers</p>
                </div>

                <div className="bg-red-50 rounded-xl p-4">
                  <div className="flex items-center justify-center gap-2 text-red-600 mb-2">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="text-2xl font-bold">{totalQuestions - score}</span>
                  </div>
                  <p className="text-red-700 text-sm font-medium">Wrong Answers</p>
                </div>

                <div className="bg-indigo-50 rounded-xl p-4">
                  <div className="flex items-center justify-center gap-2 text-indigo-600 mb-2">
                    <span className="text-2xl font-bold">{gradeInfo.grade}</span>
                  </div>
                  <p className="text-indigo-700 text-sm font-medium">Grade</p>
                </div>

                <div className="bg-purple-50 rounded-xl p-4">
                  <div className="flex items-center justify-center gap-2 text-purple-600 mb-2">
                    <span className="text-2xl font-bold">{totalQuestions}</span>
                  </div>
                  <p className="text-purple-700 text-sm font-medium">Total Questions</p>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="text-center mt-8 py-4 bg-gray-50 rounded-xl">
              <p className="text-lg font-medium text-gray-700">{gradeInfo.message}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                onClick={() => onNavigate('take-quiz', { quizId: quiz.id })}
                className={`flex-1 py-3 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 ${
                  isEngineering && branchInfo 
                    ? `bg-gradient-to-r ${branchInfo.color}` 
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Retake Quiz
              </button>
              <button
                onClick={() => onNavigate('quizzes')}
                className="flex-1 py-3 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Browse More Quizzes
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Review Your Answers</h2>

          <div className="space-y-6">
            {quiz.questions.map((question, index) => {
              const userAnswer = answers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              const isUnanswered = userAnswer === -1;

              return (
                <div
                  key={question.id}
                  className={`p-5 rounded-xl border-2 ${
                    isCorrect
                      ? 'border-green-200 bg-green-50'
                      : isUnanswered
                      ? 'border-gray-200 bg-gray-50'
                      : 'border-red-200 bg-red-50'
                  }`}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <span
                      className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                        isCorrect
                          ? 'bg-green-500 text-white'
                          : isUnanswered
                          ? 'bg-gray-400 text-white'
                          : 'bg-red-500 text-white'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <h3 className="text-gray-900 font-medium">{question.text}</h3>
                  </div>

                  <div className="space-y-2 ml-11">
                    {question.options.map((option, optIndex) => {
                      const isUserSelection = userAnswer === optIndex;
                      const isCorrectAnswer = question.correctAnswer === optIndex;

                      return (
                        <div
                          key={optIndex}
                          className={`flex items-center gap-3 p-3 rounded-lg ${
                            isCorrectAnswer
                              ? 'bg-green-100 border border-green-300'
                              : isUserSelection && !isCorrect
                              ? 'bg-red-100 border border-red-300'
                              : 'bg-white border border-gray-200'
                          }`}
                        >
                          <span
                            className={`flex-shrink-0 w-6 h-6 rounded flex items-center justify-center text-xs font-medium ${
                              isCorrectAnswer
                                ? 'bg-green-500 text-white'
                                : isUserSelection && !isCorrect
                                ? 'bg-red-500 text-white'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {String.fromCharCode(65 + optIndex)}
                          </span>
                          <span
                            className={`flex-1 ${
                              isCorrectAnswer ? 'text-green-800 font-medium' : 'text-gray-700'
                            }`}
                          >
                            {option}
                          </span>
                          {isCorrectAnswer && (
                            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                          {isUserSelection && !isCorrect && (
                            <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {isUnanswered && (
                    <p className="ml-11 mt-2 text-sm text-gray-500 italic">Not answered</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
