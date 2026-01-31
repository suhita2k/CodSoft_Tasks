import { useEffect, useState } from 'react';
import { Quiz, ENGINEERING_BRANCHES } from '@/types';
import { getQuizById } from '@/utils/storage';

interface TakeQuizPageProps {
  quizId: string;
  onNavigate: (page: string, data?: Record<string, string | number[]>) => void;
}

export function TakeQuizPage({ quizId, onNavigate }: TakeQuizPageProps) {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  useEffect(() => {
    const foundQuiz = getQuizById(quizId);
    if (foundQuiz) {
      setQuiz(foundQuiz);
      setAnswers(new Array(foundQuiz.questions.length).fill(-1));
    }
    setLoading(false);
  }, [quizId]);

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
          <div className="inline-flex w-20 h-20 bg-red-100 rounded-full items-center justify-center mb-6">
            <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Quiz Not Found</h2>
          <p className="text-gray-600 mb-6">The quiz you're looking for doesn't exist</p>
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

  const question = quiz.questions[currentQuestion];
  const totalQuestions = quiz.questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;
  const answeredCount = answers.filter((a) => a !== -1).length;
  
  const isEngineering = quiz.category === 'Engineering';
  const branchInfo = isEngineering ? ENGINEERING_BRANCHES.find(b => b.value === quiz.branch) : null;

  const handleSelectAnswer = (index: number) => {
    setSelectedAnswer(index);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1] !== -1 ? answers[currentQuestion + 1] : null);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1] !== -1 ? answers[currentQuestion - 1] : null);
    }
  };

  const handleSubmit = () => {
    onNavigate('results', { quizId: quiz.id, answers: answers });
  };

  const goToQuestion = (index: number) => {
    setCurrentQuestion(index);
    setSelectedAnswer(answers[index] !== -1 ? answers[index] : null);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {isEngineering && branchInfo && (
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r ${branchInfo.color} text-white text-xs rounded-full font-medium`}>
                    <span>{branchInfo.icon}</span>
                    <span>{branchInfo.value}</span>
                  </span>
                )}
                {quiz.subject && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full font-medium">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    {quiz.subject}
                  </span>
                )}
              </div>
              <h1 className="text-xl font-bold text-gray-900">{quiz.title}</h1>
              <p className="text-gray-600 text-sm">{quiz.description}</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className={`px-3 py-1 rounded-full font-medium ${
                isEngineering && branchInfo 
                  ? `bg-gradient-to-r ${branchInfo.color} text-white` 
                  : 'bg-indigo-100 text-indigo-700'
              }`}>
                {answeredCount}/{totalQuestions} answered
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                isEngineering && branchInfo 
                  ? `bg-gradient-to-r ${branchInfo.color}` 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Question Navigator - Mobile */}
          <div className="lg:hidden">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <p className="text-sm font-medium text-gray-700 mb-3">Jump to question:</p>
              <div className="flex flex-wrap gap-2">
                {quiz.questions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToQuestion(index)}
                    className={`w-9 h-9 rounded-lg font-medium text-sm transition-all ${
                      index === currentQuestion
                        ? isEngineering && branchInfo 
                          ? `bg-gradient-to-r ${branchInfo.color} text-white` 
                          : 'bg-indigo-600 text-white'
                        : answers[index] !== -1
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Question Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              {/* Question Header */}
              <div className="flex items-center gap-3 mb-6">
                <span className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold ${
                  isEngineering && branchInfo 
                    ? `bg-gradient-to-br ${branchInfo.color}` 
                    : 'bg-gradient-to-br from-indigo-600 to-purple-600'
                }`}>
                  {currentQuestion + 1}
                </span>
                <span className="text-gray-500">of {totalQuestions} questions</span>
              </div>

              {/* Question Text */}
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-8">
                {question.text}
              </h2>

              {/* Options */}
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      selectedAnswer === index
                        ? isEngineering && branchInfo 
                          ? 'border-transparent bg-gradient-to-r ' + branchInfo.color + ' text-white' 
                          : 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-medium ${
                          selectedAnswer === index
                            ? isEngineering && branchInfo 
                              ? 'bg-white/20 text-white' 
                              : 'bg-indigo-600 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className={`${
                        selectedAnswer === index 
                          ? isEngineering && branchInfo 
                            ? 'text-white font-medium' 
                            : 'text-indigo-900 font-medium' 
                          : 'text-gray-700'
                      }`}>
                        {option}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                <button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="flex items-center gap-2 px-5 py-2.5 text-gray-600 font-medium rounded-xl hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>

                {currentQuestion === totalQuestions - 1 ? (
                  <button
                    onClick={() => setShowConfirmSubmit(true)}
                    className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    Submit Quiz
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className={`flex items-center gap-2 px-5 py-2.5 text-white font-medium rounded-xl transition-all ${
                      isEngineering && branchInfo 
                        ? `bg-gradient-to-r ${branchInfo.color} hover:shadow-lg` 
                        : 'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    Next
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question Navigator - Desktop */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sticky top-24">
              <p className="text-sm font-medium text-gray-700 mb-3">Questions</p>
              <div className="grid grid-cols-4 gap-2">
                {quiz.questions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToQuestion(index)}
                    className={`w-full aspect-square rounded-lg font-medium text-sm transition-all ${
                      index === currentQuestion
                        ? isEngineering && branchInfo 
                          ? `bg-gradient-to-r ${branchInfo.color} text-white` 
                          : 'bg-indigo-600 text-white'
                        : answers[index] !== -1
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <hr className="my-4" />

              <button
                onClick={() => setShowConfirmSubmit(true)}
                className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium rounded-xl hover:shadow-lg transition-all"
              >
                Submit Quiz
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Submit Modal */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className={`inline-flex w-16 h-16 rounded-full items-center justify-center mb-4 ${
                isEngineering && branchInfo 
                  ? `bg-gradient-to-r ${branchInfo.color}` 
                  : 'bg-indigo-100'
              }`}>
                {isEngineering && branchInfo ? (
                  <span className="text-3xl">{branchInfo.icon}</span>
                ) : (
                  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Submit Quiz?</h3>
              <p className="text-gray-600">
                You've answered <strong>{answeredCount}</strong> out of <strong>{totalQuestions}</strong> questions.
                {answeredCount < totalQuestions && (
                  <span className="text-amber-600 block mt-2">
                    {totalQuestions - answeredCount} question{totalQuestions - answeredCount !== 1 ? 's' : ''} unanswered!
                  </span>
                )}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmSubmit(false)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-all"
              >
                Review
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium rounded-xl hover:shadow-lg transition-all"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
