import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ExamPage from './pages/ExamPage';
import ResultsPage from './pages/ResultsPage';
import AboutPage from './pages/AboutPage';
import NismCertifications from './pages/NismCertifications';
import ResearchAnalystPage from './pages/ResearchAnalystPage';
import CategorySelectPage from './pages/CategorySelectPage';
import CatDashboardPage from './pages/CAT/CatDashboardPage';
import SprintPage from './pages/CAT/SprintPage';
import ArchivePage from './pages/CAT/ArchivePage';
import CatPyqDashboardPage from './pages/CAT/CatPyqDashboardPage';
import CatPyqExamPage from './pages/CAT/CatPyqExamPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-gray-400 text-sm">Loading...</span>
        </div>
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return !user ? <>{children}</> : <Navigate to="/select" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* About Page */}
      <Route path="/about" element={<AboutPage />} />

      {/* NISM Certifications Page */}
      <Route
        path="/nism-certifications"
        element={<NismCertifications />}
      />

      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />

      {/* Post-login landing: "Choose Your Preparation" */}
      <Route
        path="/select"
        element={
          <ProtectedRoute>
            <CategorySelectPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      {/* CAT module */}
      <Route
        path="/cat"
        element={
          <ProtectedRoute>
            <CatDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cat/sprint/:day"
        element={
          <ProtectedRoute>
            <SprintPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cat/archive"
        element={
          <ProtectedRoute>
            <ArchivePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cat/pyqs"
        element={
          <ProtectedRoute>
            <CatPyqDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cat/pyq/:paperId"
        element={
          <ProtectedRoute>
            <CatPyqExamPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/exam/:testId"
        element={
          <ProtectedRoute>
            <ExamPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/results/:attemptId"
        element={
          <ProtectedRoute>
            <ResultsPage />
          </ProtectedRoute>
        }
      />
      <Route
  path="/research-analyst"
  element={
    <ProtectedRoute>
      <ResearchAnalystPage />
    </ProtectedRoute>
  }
/>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}