import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Briefcase, ArrowRight, Loader } from 'lucide-react';

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [role, setRole] = useState('student'); // 'student' | 'employer'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, signup } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Employer Email Validation
            if (!isLogin && role === 'employer') {
                const publicDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'live.com'];
                const domain = email.split('@')[1];
                if (publicDomains.includes(domain)) {
                    throw new Error("Employers must use a professional company email address (e.g., name@company.com).");
                }
            }

            if (isLogin) {
                await login(email, password);
            } else {
                await signup(email, password);
                // TODO: Save role (student/employer) to Firestore user profile
            }
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    }

    return (
        <div style={{
            minHeight: 'calc(100vh - 80px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <div className="glass-panel animate-fade-in" style={{
                width: '100%',
                maxWidth: '450px',
                padding: '2.5rem',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Decorational Element */}
                <div style={{
                    position: 'absolute', top: '-50px', right: '-50px',
                    width: '150px', height: '150px',
                    background: 'var(--primary)',
                    filter: 'blur(80px)', opacity: 0.4, borderRadius: '50%'
                }} />

                <div style={{ textAlign: 'center', marginBottom: '2rem', position: 'relative' }}>
                    <h2 style={{
                        fontSize: '2rem',
                        background: 'linear-gradient(to right, #fff, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                        marginBottom: '0.5rem'
                    }}>
                        {isLogin ? 'Welcome Back' : 'Join SkillVerify'}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        {isLogin ? 'Access your verified portfolio' : 'Start your journey to verified skills'}
                    </p>
                </div>

                {/* Role Toggles */}
                {!isLogin && (
                    <div style={{
                        display: 'flex', gap: '1rem', marginBottom: '2rem',
                        padding: '4px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px'
                    }}>
                        <button
                            type="button"
                            onClick={() => setRole('student')}
                            className={`role-toggle-btn ${role === 'student' ? 'active' : ''}`}
                        >
                            <User size={18} /> Student
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole('employer')}
                            className={`role-toggle-btn ${role === 'employer' ? 'active' : ''}`}
                        >
                            <Briefcase size={18} /> Employer
                        </button>
                    </div>
                )}

                {error && <div style={{
                    padding: '0.75rem', marginBottom: '1.5rem',
                    background: 'rgba(239, 68, 68, 0.15)', color: '#fca5a5',
                    borderRadius: '8px', fontSize: '0.9rem', border: '1px solid rgba(239, 68, 68, 0.2)'
                }}>{error}</div>}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            {role === 'employer' ? 'Professional Email' : 'Personal Email'}
                        </label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                width: '100%', padding: '0.875rem',
                                background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)',
                                borderRadius: '8px', color: 'white', outline: 'none',
                                fontSize: '1rem', transition: 'border-color 0.2s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: '100%', padding: '0.875rem',
                                background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)',
                                borderRadius: '8px', color: 'white', outline: 'none',
                                fontSize: '1rem', transition: 'border-color 0.2s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary"
                        style={{ marginTop: '0.5rem', width: '100%', padding: '1rem' }}
                    >
                        {loading ? <Loader className="animate-spin" /> : (
                            <>
                                {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </form>

                <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                    </span>
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        style={{
                            background: 'none', border: 'none', color: 'var(--text-accent)',
                            fontWeight: 600, cursor: 'pointer', textDecoration: 'underline'
                        }}
                    >
                        {isLogin ? 'Sign Up' : 'Log In'}
                    </button>
                </div>
            </div>
        </div>
    );
}
