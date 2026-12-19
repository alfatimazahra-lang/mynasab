import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { KinshipPage } from './pages/KinshipPage';
import { QuranPage } from './pages/QuranPage';
import { ToolkitPage } from './pages/ToolkitPage';
import { MatrimonyPage } from './pages/MatrimonyPage';
import { KhumsPage } from './pages/KhumsPage';
import { SubmitShajraPage } from './pages/SubmitShajraPage';
import { MatrimonyPage } from './pages/MatrimonyPage';
import { KhumsPage } from './pages/KhumsPage';
import { ShiaHubPage } from './pages/ShiaHubPage';
import { SubmitShajraPage } from './pages/SubmitShajraPage';
import { QuranPage } from './pages/QuranPage';
import { ToolkitPage } from './pages/ToolkitPage';
import { ShiaHubPage } from './pages/ShiaHubPage';
import { KinshipPage } from './pages/KinshipPage';
import { MushafFrame } from './components/MushafFrame';
import { FloatingGlassDock } from './components/FloatingGlassDock';
import { useAuth } from './lib/auth';
import { MainLayout } from './components/Layout';
import { PWAUpdateToast } from './components/PWAUpdateToast';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-600 border-t-transparent" />
      </div>
    )
  }

  return user ? <>{children}</> : <Navigate to="/login" replace />
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-600 border-t-transparent" />
      </div>
    )
  }

  return user ? <Navigate to="/" replace /> : <>{children}</>
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={
        <PublicRoute><Login /></PublicRoute>
      } />
      <Route path="/signup" element={
        <PublicRoute><Signup /></PublicRoute>
      } />

      {/* Protected routes */}
      <Route element={
        <PrivateRoute>
          <MainLayout>
            <Routes>
              {/* Main App */}
              <Route path="/" element={<Home />} />
              <Route path="/tree" element={<Tree />} />
              <Route path="/register" element={<Register />} />
              <Route path="/edit/:id" element={<Register />} />
              <Route path="/search" element={<Search />} />
              <Route path="/person/:id" element={<PersonDetail />} />
              <Route path="/verify/:certCode" element={<CertificateModalWrapper />} />
              
              {/* Shia Toolkit */}
              <Route path="/toolkit" element={<Toolkit />} />
              <Route path="/quran" element={<QuranReader />} />
              <Route path="/quran/:surah" element={<QuranReader />} />
              <Route path="/quran/:surah/:ayah" element={<QuranReader />} />
              <Route path="/duas" element={<DuaReader />} />
              <Route path="/duas/:slug" element={<DuaReader />} />
              <Route path="/ziyarats" element={<ZiyaratReader />} />
              <Route path="/ziyarats/:id" element={<ZiyaratReader />} />
              <Route path="/shajra" element={<ShajraBrowser />} />
              <Route path="/shajra/:personCode" element={<ShajraBrowser />} />
            </Routes>
          </MainLayout>
        </PrivateRoute>
      } />

      {/* Redirect root to home or login */}
      <Route path="/" element={<Navigate to="/toolkit" replace />} />
      <Route path="*" element={<Navigate to="/toolkit" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <PWAUpdateToast />
    </BrowserRouter>
  )
}

export default App