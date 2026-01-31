import { useState, useEffect, useCallback } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { CreateQuizPage } from '@/pages/CreateQuizPage';
import { QuizzesPage } from '@/pages/QuizzesPage';
import { TakeQuizPage } from '@/pages/TakeQuizPage';
import { ResultsPage } from '@/pages/ResultsPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { initializeSampleData } from '@/utils/storage';

type PageData = {
  quizId?: string;
  answers?: number[];
};

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageData, setPageData] = useState<PageData>({});

  useEffect(() => {
    initializeSampleData();
  }, []);

  const handleNavigate = useCallback((page: string, data?: Record<string, string | number[]>) => {
    setCurrentPage(page);
    if (data) {
      setPageData(data as PageData);
    } else {
      setPageData({});
    }
    // Scroll to top on navigation
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'register':
        return <RegisterPage onNavigate={handleNavigate} />;
      case 'create':
        return <CreateQuizPage onNavigate={handleNavigate} />;
      case 'quizzes':
        return <QuizzesPage onNavigate={handleNavigate} />;
      case 'take-quiz':
        return <TakeQuizPage quizId={pageData.quizId || ''} onNavigate={handleNavigate} />;
      case 'results':
        return (
          <ResultsPage
            quizId={pageData.quizId || ''}
            answers={pageData.answers || []}
            onNavigate={handleNavigate}
          />
        );
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      {renderPage()}
    </Layout>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
