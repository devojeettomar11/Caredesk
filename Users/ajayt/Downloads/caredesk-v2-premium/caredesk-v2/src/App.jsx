// ── App.jsx ──────────────────────────────────────────────

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import SubmitComplaint from './pages/SubmitComplaint';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Complaints from './pages/Complaints';

// Wrap protected pages in the sidebar Layout
function AuthenticatedApp({ children }) {
  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/"          element={<SubmitComplaint />} />
      <Route path="/login"     element={<Login />} />
      <Route path="/dashboard" element={<AuthenticatedApp><Dashboard /></AuthenticatedApp>} />
      <Route path="/complaints"element={<AuthenticatedApp><Complaints /></AuthenticatedApp>} />
      <Route path="*"          element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background:'rgba(20,25,40,0.95)',
              color:'rgba(255,255,255,0.9)',
              border:'1px solid rgba(255,255,255,0.1)',
              borderRadius:12,
              fontFamily:'var(--sans)',
              fontSize:'0.875rem',
              backdropFilter:'blur(20px)',
              boxShadow:'0 8px 32px rgba(0,0,0,0.4)',
            },
            success:{ iconTheme:{ primary:'#10b981', secondary:'#fff' } },
            error:  { iconTheme:{ primary:'#f43f5e', secondary:'#fff' } },
          }}
        />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
