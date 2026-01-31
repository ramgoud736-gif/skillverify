import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { ShieldCheck, SunMoon } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UploadProject from './pages/UploadProject';
import AnalysisResults from './pages/AnalysisResults';
import Assessment from './pages/Assessment';
import AssessmentsList from './pages/AssessmentsList';

// Public Home Page
const Home = () => (
  <div className="container" style={{ paddingTop: '6rem', textAlign: 'center' }}>
    <div style={{
      position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%, -50%)',
      width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
      zIndex: -1, pointerEvents: 'none'
    }} />

    <div className="glass-panel animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '900px', margin: '0 auto', border: '1px solid rgba(255,255,255,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
        <div style={{
          width: '80px', height: '80px', borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(236, 72, 153, 0.2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <ShieldCheck size={48} color="#f8fafc" />
        </div>
      </div>
      <h1 style={{ marginBottom: '1.5rem', fontSize: '3.5rem', letterSpacing: '-0.02em' }}>
        Skill Validation <br />
        <span style={{ background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}>Beyond Credentials</span>
      </h1>
      <p style={{ marginBottom: '2.5rem', fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
        The premium platform for students to prove their skills and for employers to find verified talent. Blockchain-ready, Aesthetic, Professional.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link to="/login" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>Get Started</Link>
        <button className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>Learn More</button>
      </div>
    </div>
  </div>
);

// Protected Route Wrapper
function PrivateRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
}

// Navigation Component
function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="glass-panel" style={{
      position: 'sticky', top: '1rem', margin: '0 1rem', padding: '1rem 2rem',
      borderRadius: '100px', marginTop: '1rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 100
    }}>
      <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', color: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <ShieldCheck size={28} color="#6366f1" style={{ minWidth: '28px' }} />
        SkillVerify
      </Link>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Home</Link>
        <Link to="/upload" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Validate Skills</Link>
        <Link to="/assessments" style={{ color: 'var(--text-secondary)' }}>Assessments</Link>

      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        {currentUser ? (
          <Link to="/dashboard" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', borderRadius: '50px' }}>
            Dashboard
          </Link>
        ) : (
          <Link to="/login" className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', borderRadius: '50px' }}>
            Login
          </Link>
        )}
        <button
          onClick={() => {
            const newTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
          }}
          className="btn btn-outline"
          style={{ padding: '0.5rem', borderRadius: '50%', aspectRatio: '1/1' }}
          title="Toggle Theme"
        >
          <SunMoon size={20} />
        </button>
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-shell">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/upload"
                element={
                  <PrivateRoute>
                    <UploadProject />
                  </PrivateRoute>
                }
              />
              <Route
                path="/results"
                element={
                  <PrivateRoute>
                    <AnalysisResults />
                  </PrivateRoute>
                }
              />
              <Route
                path="/jobs"
                element={
                  <PrivateRoute>
                    <AnalysisResults />
                  </PrivateRoute>
                }
              />
              <Route
                path="/assessments"
                element={
                  <PrivateRoute>
                    <AssessmentsList />
                  </PrivateRoute>
                }
              />
              <Route
                path="/assessment/:id"
                element={
                  <PrivateRoute>
                    <Assessment />
                  </PrivateRoute>
                }
              />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
