import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate('/login');
        } catch {
            console.error("Failed to log out");
        }
    }

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
                            Student Dashboard
                        </h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Welcome back, {currentUser?.email}</p>
                    </div>
                    <button onClick={handleLogout} className="btn btn-outline">Log Out</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {/* Placeholder for Widgets */}
                <div className="glass-panel" style={{ padding: '1.5rem', minHeight: '200px' }}>
                    <h3>My Badges</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>No badges earned yet. Upload a project to get verified.</p>
                    <button onClick={() => navigate('/upload')} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                        Validate Project
                    </button>
                </div>
                <div className="glass-panel" style={{ padding: '1.5rem', minHeight: '200px' }}>
                    <h3>Pending Assessments</h3>
                    <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Complete challenges to upgrade your rank.</p>
                    <button onClick={() => navigate('/results')} className="btn btn-outline">Browse Matches</button>
                </div>
            </div>
        </div>
    );
}
