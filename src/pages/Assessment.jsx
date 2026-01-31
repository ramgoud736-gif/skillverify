import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { CheckCircle, AlertCircle, Clock, Globe } from 'lucide-react';

const MOCK_QUESTIONS = []; // Now unused, replaced by dynamic generation

export default function Assessment() {
    const location = useLocation();
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    // Get questions from navigation state or empty array (handle gracefully)
    // Fallback included just in case
    const [questions, setQuestions] = useState(location.state?.questions || []);

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!location.state?.questions) {
            // If accessed directly without generating questions, redirect back
            navigate('/assessments');
        }
    }, [location, navigate]);

    if (questions.length === 0) return <div>Loading Assessment...</div>;

    const handleAnswer = (val) => {
        if (submitted) return;
        const q = questions[currentQuestion];

        if (q.type === 'multiple') {
            // Toggle selection
            const current = answers[currentQuestion] || [];
            const newAns = current.includes(val)
                ? current.filter(i => i !== val)
                : [...current, val];
            setAnswers({ ...answers, [currentQuestion]: newAns });
        } else if (q.type === 'text') {
            setAnswers({ ...answers, [currentQuestion]: val });
        } else {
            // Single choice
            setAnswers({ ...answers, [currentQuestion]: val });
        }
    };

    const isSelected = (idx) => {
        const ans = answers[currentQuestion];
        if (questions[currentQuestion].type === 'multiple') {
            return Array.isArray(ans) && ans.includes(idx);
        }
        return ans === idx;
    };

    const handleSubmit = async () => {
        let calculatedScore = 0;
        questions.forEach((q, index) => {
            const ans = answers[index];
            if (q.type === 'multiple') {
                const userAns = (ans || []).sort().toString();
                const correctAns = q.correct.sort().toString();
                if (userAns === correctAns) calculatedScore++;
            } else if (q.type === 'text') {
                if (ans && ans.trim().toLowerCase() === q.correct.toLowerCase()) calculatedScore++;
            } else {
                if (ans === q.correct) calculatedScore++;
            }
        });

        const finalScore = (calculatedScore / questions.length) * 100;
        setScore(finalScore);
        setSubmitted(true);
        setSaving(true);

        try {
            await addDoc(collection(db, "assessment_results"), {
                userId: currentUser.uid,
                userEmail: currentUser.email,
                score: finalScore,
                skill: "Frontend Development",
                timestamp: new Date()
            });
            setSaving(false);
        } catch (error) {
            console.error("Error saving score:", error);
            setSaving(false);
        }
    };

    const [showReview, setShowReview] = useState(false);

    // Review Component Helper
    const ReviewSection = () => (
        <div style={{ marginTop: '2rem', textAlign: 'left' }}>
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Detailed Explanations (AI Agent)</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {questions.map((q, idx) => {
                    const ans = answers[idx];
                    let isCorrect = false;
                    let userDisplay = "Not Answered";
                    let correctDisplay = "";

                    if (q.type === 'multiple') {
                        const userVals = (ans || []).sort();
                        isCorrect = userVals.toString() === q.correct.sort().toString();
                        userDisplay = userVals.map(i => q.options[i]).join(', ');
                        correctDisplay = q.correct.map(i => q.options[i]).join(', ');
                    } else if (q.type === 'text') {
                        isCorrect = ans && ans.trim().toLowerCase() === q.correct.toLowerCase();
                        userDisplay = ans || "-";
                        correctDisplay = q.correct;
                    } else {
                        isCorrect = ans === q.correct;
                        userDisplay = q.options[ans];
                        correctDisplay = q.options[q.correct];
                    }

                    return (
                        <div key={idx} style={{
                            padding: '1.5rem', borderRadius: '12px',
                            background: isCorrect ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            border: isCorrect ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(239, 68, 68, 0.3)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                {isCorrect ? <CheckCircle size={18} color="#34d399" /> : <AlertCircle size={18} color="#ef4444" />}
                                <strong style={{ color: isCorrect ? '#34d399' : '#ef4444' }}>Question {idx + 1}</strong>
                                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>({q.type})</span>
                            </div>
                            <p style={{ fontWeight: 600, marginBottom: '1rem' }}>{q.question}</p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
                                <div>
                                    <span style={{ color: 'var(--text-secondary)' }}>Your Answer:</span>
                                    <div style={{ color: isCorrect ? 'var(--text-primary)' : '#ef4444' }}>{userDisplay || 'None'}</div>
                                </div>
                                <div>
                                    <span style={{ color: 'var(--text-secondary)' }}>Correct Answer:</span>
                                    <div style={{ color: '#34d399' }}>{correctDisplay}</div>
                                </div>
                            </div>

                            <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '8px', fontSize: '0.9rem' }}>
                                <strong style={{ color: 'var(--primary)' }}>AI Explanation:</strong> {q.explanation}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );

    return (
        <div className="container" style={{ paddingTop: '4rem', maxWidth: '800px', paddingBottom: '4rem' }}>
            <div className="glass-panel" style={{ padding: '2rem' }}>

                {!submitted ? (
                    <>
                        {/* Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <div>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-accent)' }}>Assessment</span>
                                <h2>Frontend Development Quiz</h2>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                    <Globe size={18} />
                                    <span>{questions.length} Questions</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                    <Clock size={18} />
                                    <span>20:00</span>
                                </div>
                            </div>
                        </div>

                        {/* Question Card */}
                        <div style={{ marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span style={{
                                    fontSize: '0.8rem', padding: '0.25rem 0.5rem', borderRadius: '4px',
                                    background: 'rgba(255,255,255,0.1)', color: 'var(--text-secondary)'
                                }}>
                                    Question {currentQuestion + 1} of {questions.length}
                                </span>
                                <span style={{
                                    fontSize: '0.8rem', padding: '0.25rem 0.5rem', borderRadius: '4px',
                                    background: 'rgba(99, 102, 241, 0.2)', color: '#a5b4fc',
                                    textTransform: 'capitalize'
                                }}>
                                    {questions[currentQuestion].type} • {questions[currentQuestion].source || 'LeetCode'}
                                </span>
                            </div>

                            <h3 style={{ marginBottom: '1.5rem' }}>
                                {questions[currentQuestion].question}
                            </h3>

                            {/* Options / Input */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {questions[currentQuestion].type === 'text' ? (
                                    <input
                                        type="text"
                                        value={answers[currentQuestion] || ''}
                                        onChange={(e) => handleAnswer(e.target.value)}
                                        placeholder="Type your answer here..."
                                        style={{
                                            padding: '1rem', borderRadius: '8px',
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid var(--glass-border)',
                                            color: 'var(--text-primary)', width: '100%', fontSize: '1rem'
                                        }}
                                    />
                                ) : (
                                    questions[currentQuestion].options.map((option, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleAnswer(index)}
                                            className={`option-card ${isSelected(index) ? 'selected' : ''}`}
                                        >
                                            <div className="selection-indicator" style={{
                                                borderRadius: questions[currentQuestion].type === 'multiple' ? '4px' : '50%'
                                            }}>
                                                {isSelected(index) && <div style={{ width: '8px', height: '8px', background: 'white', borderRadius: questions[currentQuestion].type === 'multiple' ? '1px' : '50%' }} />}
                                            </div>
                                            {option}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Navigation */}
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <button
                                disabled={currentQuestion === 0}
                                onClick={() => setCurrentQuestion(curr => curr - 1)}
                                className="btn btn-outline"
                            >
                                Previous
                            </button>

                            {currentQuestion < questions.length - 1 ? (
                                <button
                                    onClick={() => setCurrentQuestion(curr => curr + 1)}
                                    className="btn btn-primary"
                                >
                                    Next
                                </button>
                            ) : (
                                <button
                                    onClick={handleSubmit}
                                    className="btn btn-primary"
                                    style={{ background: 'var(--secondary)' }}
                                >
                                    Submit
                                </button>
                            )}
                        </div>
                    </>
                ) : (
                    // Result & Review View
                    <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                        {!showReview ? (
                            <div className="animate-fade-in">
                                <div style={{ marginBottom: '2rem' }}>
                                    <div style={{
                                        width: '120px', height: '120px', margin: '0 auto 1.5rem',
                                        borderRadius: '50%', border: '4px solid var(--primary)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '2.5rem', fontWeight: 'bold'
                                    }}>
                                        {Math.round(score)}%
                                    </div>
                                    <h2>Assessment Complete!</h2>
                                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                        {saving ? "Saving results..." : "Your results have been recorded."}
                                    </p>

                                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                        <button
                                            onClick={() => setShowReview(true)}
                                            className="btn btn-primary"
                                        >
                                            Review Solutions
                                        </button>
                                        <button
                                            onClick={() => navigate('/dashboard')}
                                            className="btn btn-outline"
                                        >
                                            Dashboard
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="animate-fade-in">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                    <h2>Assessment Analysis</h2>
                                    <button onClick={() => navigate('/dashboard')} className="btn btn-outline">Exit</button>
                                </div>
                                <ReviewSection />
                            </div>
                        )}
                    </div>
                )}

            </div>
        </div>
    );
}
