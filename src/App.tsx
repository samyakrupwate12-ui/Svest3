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
const AccountPage = lazy(() => import('./pages/AccountPage'));

// Practice Questions Module
const PracticeLandingPage = lazy(() => import('./pages/CAT/PracticeLandingPage'));
const PracticeTopicPage = lazy(() => import('./pages/CAT/PracticeTopicPage'));
const PracticeSessionPage = lazy(() => import('./pages/CAT/PracticeSessionPage'));
const PracticeResultsPage = lazy(() => import('./pages/CAT/PracticeResultsPage'));
const PracticeReviewPage = lazy(() => import('./pages/CAT/PracticeReviewPage'));
const PracticePerformancePage = lazy(() => import('./pages/CAT/PracticePerformancePage'));
const PracticeArchivePage = lazy(() => import('./pages/CAT/PracticeArchivePage'));

// Lazy loaded legal components
const TermsAndConditionsPage = lazy(() => import('./pages/TermsAndConditionsPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const RefundPolicyPage = lazy(() => import('./pages/RefundPolicyPage'));
const CopyrightDisclaimerPage = lazy(() => import('./pages/CopyrightDisclaimerPage'));
const LearnPage = lazy(() => import('./pages/LearnPage'));
const AuthCallbackPage = lazy(() => import('./pages/AuthCallbackPage'));

import React, { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('SVEST Error Boundary caught an error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 text-slate-900 dark:text-white">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-md w-full shadow-lg text-center space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Something went wrong</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              An error occurred while loading this view.
            </p>
            {this.state.error?.message && (
              <pre className="text-[11px] bg-slate-100 dark:bg-slate-800 p-3 rounded-xl overflow-x-auto text-left font-mono text-rose-600 dark:text-rose-400">
                {this.state.error.message}
              </pre>
            )}
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.href = '/cat/practice';
                }}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer transition-colors"
              >
                Go to Practice Bank
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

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

        <Route path="/auth/callback" element={<AuthCallbackPage />} />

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

        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <AccountPage />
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

        {/* CAT Practice Questions routes */}
        <Route path="/cat/practice" element={<PracticeLandingPage />} />
        <Route path="/cat/practice/:section" element={<PracticeTopicPage />} />
        <Route path="/cat/practice/session" element={<PracticeSessionPage />} />
        <Route path="/cat/practice/results/:sessionId" element={<PracticeResultsPage />} />
        <Route path="/cat/practice/review/:sessionId" element={<PracticeReviewPage />} />
        <Route path="/cat/practice/performance" element={<PracticePerformancePage />} />
        <Route path="/cat/practice/archive" element={<PracticeArchivePage />} />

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
          <ErrorBoundary>
            <AppRoutes />
          </ErrorBoundary>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}