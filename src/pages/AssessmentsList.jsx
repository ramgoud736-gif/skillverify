import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Clock, ChevronRight, Award } from 'lucide-react';
import { generateAssessment } from '../services/aiAgent';

export default function AssessmentsList() {
    const [data, setData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // In a real app, fetch from Firebase. For now, reading the "Analysis" result.
        // If no analysis, show default mock assessments
        const stored = localStorage.getItem('latestAnalysis');
        if (stored) {
            setData(JSON.parse(stored));
        } else {
            // Default mock data if user hasn't uploaded yet
            setData({
                recommendedAssessments: [
                    { id: 'a1', title: 'React Fundamentals', estimatedTime: '15 min', difficulty: 'Medium' },
                    { id: 'a2', title: 'JavaScript ES6+', estimatedTime: '20 min', difficulty: 'Easy' },
                    { id: 'a3', title: 'CSS Layouts Master', estimatedTime: '25 min', difficulty: 'Hard' }
                ]
            });
        }
    }, []);

    if (!data) return null;

    return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>

            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Skill Assessments</h1>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Prove your expertise. Complete these assessments to verify your skills and earn badges visible to top employers.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                {data.recommendedAssessments.map((assessment, index) => (
                    <div key={index} className="glass-panel" style={{
                        padding: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        transition: 'transform 0.2s',
                        cursor: 'default'
                    }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        <div>
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                padding: '0.5rem 1rem', borderRadius: '100px',
                                background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)',
                                fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem'
                            }}>
                                <Brain size={16} /> Skill Check
                            </div>

                            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{assessment.title}</h3>

                            <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Clock size={16} /> {assessment.estimatedTime}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Award size={16} /> {assessment.difficulty}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={async () => {
                                // Trigger N8n Webhook from provided workflow
                                try {
                                    console.log("Triggering N8n Workflow...");
                                    // Using the ID from 'My workflow (3).json'
                                    // Replace 'http://localhost:5678' with your actual N8n instance URL if different
                                    fetch('http://localhost:5678/webhook/87c72521-61ca-4a78-9a26-7202de930b2f', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({
                                            assessmentId: '1',
                                            assessmentTitle: assessment.title,
                                            timestamp: new Date().toISOString()
                                        })
                                    }).catch(err => console.error("Webhook trigger failed (likely CORS or offline):", err));
                                } catch (e) { console.error(e); }

                                // Generate Questions (5 Easy, 5 Med, 5 Hard)
                                // Simulating "Fetched from Leetcode/Hackerrank"
                                const questions = generateAssessment();
                                console.log("Generated Questions:", questions);

                                navigate('/assessment/1', { state: { questions } });
                            }}
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'space-between', padding: '1rem' }}
                        >
                            Start Assessment <ChevronRight size={20} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
