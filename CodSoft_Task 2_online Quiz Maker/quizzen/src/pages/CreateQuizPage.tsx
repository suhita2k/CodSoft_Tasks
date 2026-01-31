import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Question, QuizCategory, EngineeringBranch, QUIZ_CATEGORIES, ENGINEERING_BRANCHES } from '@/types';
import { createQuiz, generateId } from '@/utils/storage';

interface CreateQuizPageProps {
  onNavigate: (page: string) => void;
}

interface QuestionForm {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export function CreateQuizPage({ onNavigate }: CreateQuizPageProps) {
  const { user, isAuthenticated } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<QuizCategory>('General');
  const [branch, setBranch] = useState<EngineeringBranch | ''>('');
  const [subject, setSubject] = useState('');
  const [questions, setQuestions] = useState<QuestionForm[]>([
    { id: generateId(), text: '', options: ['', '', '', ''], correctAnswer: 0 },
  ]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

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
          <p className="text-gray-600 mb-6">Please sign in to create quizzes</p>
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

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: generateId(), text: '', options: ['', '', '', ''], correctAnswer: 0 },
    ]);
  };

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const updateQuestion = (index: number, field: keyof QuestionForm, value: string | number | string[]) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const updated = [...questions];
    updated[questionIndex].options[optionIndex] = value;
    setQuestions(updated);
  };

  const handleCategoryChange = (newCategory: QuizCategory) => {
    setCategory(newCategory);
    if (newCategory !== 'Engineering') {
      setBranch('');
      setSubject('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please enter a quiz title');
      return;
    }

    if (!description.trim()) {
      setError('Please enter a quiz description');
      return;
    }

    if (category === 'Engineering' && !branch) {
      setError('Please select an engineering branch');
      return;
    }

    if (category === 'Engineering' && !subject.trim()) {
      setError('Please enter a subject/topic for the engineering quiz');
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.text.trim()) {
        setError(`Question ${i + 1} is empty`);
        return;
      }
      const filledOptions = q.options.filter(o => o.trim());
      if (filledOptions.length < 4) {
        setError(`Question ${i + 1} must have 4 options`);
        return;
      }
    }

    setSaving(true);

    const formattedQuestions: Question[] = questions.map(q => ({
      id: q.id,
      text: q.text,
      options: q.options,
      correctAnswer: q.correctAnswer,
    }));

    createQuiz({
      title,
      description,
      creatorId: user!.id,
      creatorName: user!.username,
      questions: formattedQuestions,
      category,
      branch: category === 'Engineering' ? (branch as EngineeringBranch) : undefined,
      subject: category === 'Engineering' ? subject : undefined,
    });

    setSaving(false);
    onNavigate('dashboard');
  };

  const selectedBranchInfo = ENGINEERING_BRANCHES.find(b => b.value === branch);

  return (
    <div className="min-h-[calc(100vh-64px)] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Quiz</h1>
          <p className="text-gray-600">Fill in the details below to create your quiz</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 flex items-center gap-2">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* Quiz Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quiz Information</h2>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Quiz Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                  placeholder="e.g., JavaScript Fundamentals"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none"
                  placeholder="Describe what this quiz is about..."
                />
              </div>

              {/* Category Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {QUIZ_CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => handleCategoryChange(cat.value)}
                      className={`p-3 rounded-xl border-2 text-center transition-all ${
                        category === cat.value
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                          : 'border-gray-200 hover:border-indigo-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-2xl block mb-1">{cat.icon}</span>
                      <span className="text-xs font-medium">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Engineering Branch Selection */}
              {category === 'Engineering' && (
                <div className="animate-fade-in">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Engineering Branch <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {ENGINEERING_BRANCHES.map((b) => (
                      <button
                        key={b.value}
                        type="button"
                        onClick={() => setBranch(b.value)}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${
                          branch === b.value
                            ? `border-transparent bg-gradient-to-br ${b.color} text-white shadow-lg`
                            : 'border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <span className="text-2xl block mb-2">{b.icon}</span>
                        <span className="text-xs font-medium block">{b.value}</span>
                        <span className={`text-[10px] block mt-0.5 ${branch === b.value ? 'text-white/80' : 'text-gray-400'}`}>
                          {b.label.split(' ').slice(0, 2).join(' ')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subject/Topic for Engineering */}
              {category === 'Engineering' && branch && (
                <div className="animate-fade-in">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject/Topic <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    {selectedBranchInfo && (
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">
                        {selectedBranchInfo.icon}
                      </span>
                    )}
                    <input
                      type="text"
                      id="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                      placeholder={`e.g., ${
                        branch === 'CSE' ? 'Data Structures, Algorithms, DBMS' :
                        branch === 'ECE' ? 'Digital Electronics, Signal Processing' :
                        branch === 'EEE' ? 'Power Systems, Control Systems' :
                        branch === 'MECH' ? 'Thermodynamics, Fluid Mechanics' :
                        'Structural Analysis, Surveying'
                      }`}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-6">
            {questions.map((question, qIndex) => (
              <div key={question.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Question {qIndex + 1}</h3>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeQuestion(qIndex)}
                      className="text-red-500 hover:text-red-600 p-1"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Text
                    </label>
                    <input
                      type="text"
                      value={question.text}
                      onChange={(e) => updateQuestion(qIndex, 'text', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                      placeholder="Enter your question here..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Options (select the correct answer)
                    </label>
                    <div className="space-y-3">
                      {question.options.map((option, oIndex) => (
                        <div key={oIndex} className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => updateQuestion(qIndex, 'correctAnswer', oIndex)}
                            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all ${
                              question.correctAnswer === oIndex
                                ? 'border-green-500 bg-green-500'
                                : 'border-gray-300 hover:border-green-400'
                            }`}
                          >
                            {question.correctAnswer === oIndex && (
                              <svg className="w-full h-full text-white p-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </button>
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                            placeholder={`Option ${oIndex + 1}`}
                          />
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Click the circle to mark the correct answer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Question Button */}
          <button
            type="button"
            onClick={addQuestion}
            className="w-full mt-6 py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-600 font-medium hover:border-indigo-400 hover:text-indigo-600 transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Another Question
          </button>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300 transition-all disabled:opacity-50"
            >
              {saving ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Creating Quiz...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Create Quiz
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="sm:w-40 py-4 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
