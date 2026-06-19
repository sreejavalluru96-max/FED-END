import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
 
// Context Providers (Context API / Global State)
import { AuthProvider } from './context/AuthContext';
import { FavouritesProvider } from './context/FavouritesContext';
 
// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './routes/ProtectedRoutes.jsx';
 
// Pages — SPA Routing
import HomePage from './pages/HomePage';
import ToolsPage from './pages/ToolsPage';
import ToolDetailPage from './pages/ToolDetailPage';
import ComparePage from './pages/ComparePage';
import FavouritesPage from './pages/FavouritesPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
 
// ─── Loading Fallback ───────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div style={{
      minHeight: '60vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', flexDirection: 'column', gap: 16
    }}>
      <div style={{
        width: 44, height: 44,
        border: '3px solid #E8E6FF',
        borderTop: '3px solid #6C63FF',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <p style={{ color: '#9CA3AF', fontSize: 13 }}>Loading…</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
 
// ─── Layout Wrapper ─────────────────────────────────────────────────────────
// Container component: wraps pages with Navbar + Footer
function Layout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        {/* Error Boundary: wraps all page content */}
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
 
// ─── App Root ───────────────────────────────────────────────────────────────
export default function App() {
  return (
    /*
     * Providers (Context API):
     *   AuthProvider     — global user auth state (lifted state + context)
     *   FavouritesProvider — global favourites (Context API + localStorage)
     *
     * BrowserRouter — enables SPA routing with history API
     */
    <AuthProvider>
      <FavouritesProvider>
        <BrowserRouter>
          {/*
           * Suspense — fallback UI while lazy-loaded chunks resolve.
           * Wraps all Routes so any Suspense boundary in child routes
           * shows PageLoader instead of a blank screen.
           */}
          <Suspense fallback={<PageLoader />}>
            <Routes>
 
              {/* ── Login: no Navbar/Footer ─────────────────────── */}
              <Route path="/login" element={<LoginPage />} />
 
              {/* ── Public routes: with Layout ──────────────────── */}
              <Route
                path="/"
                element={
                  <Layout>
                    <HomePage />
                  </Layout>
                }
              />
 
              {/* Basic route */}
              <Route
                path="/tools"
                element={
                  <Layout>
                    <ToolsPage />
                  </Layout>
                }
              />
 
              {/* Dynamic route: /tools/:id */}
              <Route
                path="/tools/:id"
                element={
                  <Layout>
                    <ToolDetailPage />
                  </Layout>
                }
              />
 
              {/* Nested-style route with query params: /compare?a=...&b=... */}
              <Route
                path="/compare"
                element={
                  <Layout>
                    <ComparePage />
                  </Layout>
                }
              />
 
              <Route
                path="/favourites"
                element={
                  <Layout>
                    <FavouritesPage />
                  </Layout>
                }
              />
 
              <Route
                path="/contact"
                element={
                  <Layout>
                    <ContactPage />
                  </Layout>
                }
              />
 
              {/* ── Protected route: /dashboard ─────────────────── */}
              {/*
               * ProtectedRoute: redirects to /login if not authenticated.
               * On login, redirects back to original destination via
               * location.state.from (see LoginPage + ProtectedRoute).
               */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <DashboardPage />
                    </Layout>
                  </ProtectedRoute>
                }
              />
 
              {/* ── Redirect legacy path ─────────────────────────── */}
              <Route path="/home" element={<Navigate to="/" replace />} />
 
              {/* ── 404 catch-all ───────────────────────────────── */}
              <Route
                path="*"
                element={
                  <Layout>
                    <NotFoundPage />
                  </Layout>
                }
              />
 
            </Routes>
          </Suspense>
        </BrowserRouter>
      </FavouritesProvider>
    </AuthProvider>
  );
}