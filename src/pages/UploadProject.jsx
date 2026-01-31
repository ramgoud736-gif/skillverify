import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Github, FileCode, CheckCircle, Loader, Cpu } from 'lucide-react';
import { analyzeProject } from '../services/aiAgent';

export default function UploadProject() {
    const [url, setUrl] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [progressStep, setProgressStep] = useState(0); // 0: Idle, 1: Scanning, 2: Extracting, 3: Matching
    const navigate = useNavigate();

    // N8n Webhook URLs
    const N8N_PROJECT_WEBHOOK_URL = "https://your-n8n-instance.com/webhook/analyze-project";
    const N8N_RESUME_WEBHOOK_URL = "http://localhost:5678/webhook/eb9ac44b-691a-4fa3-a0b3-feb6b9ee1f49"; // From My workflow 2

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // In a real app, upload to Firebase Storage and get URL
            console.log("File selected:", file.name);
            setUrl(`file://${file.name}`);
        }
    };

    const handleAnalysis = async (e) => {
        e.preventDefault();
        setIsAnalyzing(true);
        setProgressStep(1); // Scanning

        let analysisResult = null;

        // Trigger N8n Automation based on input type
        const isResumeUpload = url.startsWith('file://');

        try {
            if (isResumeUpload) {
                console.log("Triggering N8n Resume Analysis (Workflow 2)...");
                const response = await fetch(N8N_RESUME_WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ filename: url, timestamp: new Date().toISOString() })
                });

                if (response.ok) {
                    const n8nData = await response.json();
                    if (n8nData) analysisResult = n8nData;
                } else {
                    console.warn("N8n webhook returned error for resume, falling back to mock");
                }
            } else {
                console.log("GitHub URL detected. Using internal AI agent for code analysis.");
                // Optional: Trigger a different webhook for Code Analysis if available
            }
        } catch (error) {
            console.error("Webhook trigger failed (likely CORS or offline), falling back to mock:", error);
        }

        setTimeout(() => setProgressStep(2), 1500); // Extracting
        setTimeout(() => setProgressStep(3), 2500); // Matching

        try {
            // If N8n didn't return data (e.g. offline dev), use Mock AI Agent
            if (!analysisResult) {
                analysisResult = await analyzeProject({ url });
                // Add mock skill gaps if not present
                analysisResult.skillGaps = [
                    { name: 'System Design', reason: 'Missing architecture diagrams' },
                    { name: 'Testing', reason: 'No unit tests found' },
                    { name: 'CI/CD', reason: 'No pipeline configuration' }
                ];
            }

            // Store results
            localStorage.setItem('latestAnalysis', JSON.stringify(analysisResult));

            setTimeout(() => {
                navigate('/results');
            }, 3500);
        } catch (error) {
            console.error(error);
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="container" style={{ paddingTop: '4rem', maxWidth: '800px' }}>

            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '0.5rem' }}>Upload & Validate</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Submit your project for AI-powered skill verification.</p>
            </div>

            <div className="glass-panel" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>

                {/* Animated Background Glow for AI mode */}
                {isAnalyzing && (
                    <div className="animate-pulse" style={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        background: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15), transparent 70%)',
                        pointerEvents: 'none'
                    }} />
                )}

                {!isAnalyzing ? (
                    <form onSubmit={handleAnalysis}>
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                Project Source
                            </label>

                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <button type="button" className="btn btn-primary" style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--primary)' }}>
                                    <Github size={20} /> GitHub Repository
                                </button>
                                <label className="btn btn-outline" style={{ flex: 1, opacity: 0.8, cursor: 'pointer' }}>
                                    <Upload size={20} /> Upload Resume
                                    <input type="file" onChange={handleFileUpload} style={{ display: 'none' }} />
                                </label>
                            </div>

                            <div style={{ position: 'relative' }}>
                                <Github size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                                <input
                                    type="url"
                                    placeholder="https://github.com/username/project"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    required
                                    style={{
                                        width: '100%', padding: '1rem 1rem 1rem 3rem',
                                        background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)',
                                        borderRadius: '12px', color: 'white', outline: 'none',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1.25rem', fontSize: '1.1rem' }}>
                            <Cpu size={20} /> Start AI Analysis
                        </button>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                        <div style={{
                            width: '80px', height: '80px', margin: '0 auto 2rem',
                            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)'
                        }}>
                            <Loader className="animate-spin" size={40} color="white" />
                        </div>

                        <h3 style={{ marginBottom: '2rem' }}>Analyzing Codebase...</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px', margin: '0 auto', textAlign: 'left' }}>
                            <ProgressItem label="Scanning repository structure" active={progressStep >= 1} completed={progressStep > 1} />
                            <ProgressItem label="Extracting technical skills" active={progressStep >= 2} completed={progressStep > 2} />
                            <ProgressItem label="Matching job requirements" active={progressStep >= 3} completed={progressStep > 3} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function ProgressItem({ label, active, completed }) {
    return (
        <div style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            opacity: active ? 1 : 0.4, transition: 'opacity 0.3s'
        }}>
            <div style={{
                width: '24px', height: '24px', borderRadius: '50%',
                background: completed ? '#10b981' : (active ? 'var(--primary)' : 'rgba(255,255,255,0.1)'),
                display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                {completed && <CheckCircle size={14} color="white" />}
            </div>
            <span style={{ color: active ? 'white' : 'var(--text-secondary)' }}>{label}</span>
        </div>
    );
}
