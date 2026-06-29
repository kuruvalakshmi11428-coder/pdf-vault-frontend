import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import BottomNav from './components/BottomNav';
import Dashboard  from './pages/Dashboard';
import Upload     from './pages/Upload';
import AISummary  from './pages/AINotes';
import Profile    from './pages/Profile';
import Login      from './pages/Login';
import Signup     from './pages/Signup';
import EditProfile from './pages/EditProfile';
import ChangePassword from './pages/ChangePassword';
import ManageCategories from './pages/ManageCategories';
import AISettings from './pages/AISettings';
function AppShell() {
  const { user } = useAuth();
  return (
    <>
      <Routes>
        <Route path="/profile/ai-settings" element={<ProtectedRoute><AISettings /></ProtectedRoute>} />
        <Route path="/profile/categories" element={<ProtectedRoute><ManageCategories /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
        <Route path="/ai" element={<ProtectedRoute><AISummary /></ProtectedRoute>} />
        <Route path="/ai/:id" element={<ProtectedRoute><AISummary /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/profile/edit" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
        <Route path="/profile/security" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
      </Routes>
      {user && <BottomNav />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            style: { background: '#1A1A26', color: '#E8E8F0', border: '1px solid #2A2A3A' },
          }}
        />
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}