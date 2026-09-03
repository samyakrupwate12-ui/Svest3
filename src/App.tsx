import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AboutPage from './pages/AboutPage';
import NismCertifications from './pages/NismCertifications';

// Lazy loaded protected components
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const ExamPage = lazy(() => import('./pages/ExamPage'));
const ResultsPage = lazy(() => import('./pages/ResultsPage'));
const ResearchAnalystPage = lazy(() => import('./pages/ResearchAnalystPage'));
const CategorySelectPage = lazy(() => import('./pages/CategorySelectPage'));
const CatDashboardPage = lazy(() => import('./pages/CAT/CatDashboardPage'));
const SprintPage = lazy(() => import('./pages/CAT/SprintPage'));
const ArchivePage = lazy(() => import('./pages/CAT/ArchivePage'));
const CatPyqDashboardPage = lazy(() => import('./pages/CAT/CatPyqDashboardPage'));
const CatPyqExamPage = lazy(() => import('./pages/CAT/CatPyqExamPage'));

// Lazy loaded legal components
const TermsAndConditionsPage = lazy(() => import('./pages/TermsAndConditionsPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const RefundPolicyPage = lazy(() => import('./pages/RefundPolicyPage'));
const CopyrightDisclaimerPage = lazy(() => import('./pages/CopyrightDisclaimerPage'));
const LearnPage = lazy(() => import('./pages/LearnPage'));

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-gray-400 text-sm">Loading page...</span>
      </div>
    </div>
  );
}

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
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* About Page */}
        <Route path="/about" element={<AboutPage />} />

        {/* Learn Page */}
        <Route path="/learn" element={<LearnPage />} />

        {/* Legal Pages */}
        <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />
        <Route path="/copyright-disclaimer" element={<CopyrightDisclaimerPage />} />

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
        <Route path="/cat" element={<CatDashboardPage />} />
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
        <Route path="/cat/pyqs" element={<CatPyqDashboardPage />} />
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
    </Suspense>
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