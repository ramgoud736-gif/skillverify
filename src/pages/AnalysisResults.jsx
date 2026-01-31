import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Award, ArrowRight, Brain, Code, Briefcase } from 'lucide-react';

export default function AnalysisResults() {
    const [data, setData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const stored = localStorage.getItem('latestAnalysis');
        if (stored) {
            setData(JSON.parse(stored));
        } else {
            navigate('/upload');
        }
    }, [navigate]);

    if (!data) return null;

    return (
        <div className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>

            <div style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <span style={{
                            background: 'rgba(16, 185, 129, 0.2)', color: '#34d399',
                            padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '0.85rem', fontWeight: 600
                        }}>
                            Analysis Complete
                        </span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Just now</span>
                    </div>
                    <h1 style={{ fontSize: '2.5rem' }}>Validation Report</h1>
                </div>

                <div className="glass-panel" style={{ padding: '1rem 2rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{data.confidenceScore}%</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Confidence Score</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>

                {/* Main Content: Skills & Jobs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {/* Skills Section */}
                    <section className="glass-panel" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <Code className="text-accent" />
                            <h2>Verified Skills</h2>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                            {data.verifiedSkills.map((skill) => (
                                <div key={skill.id} style={{
                                    padding: '1.25rem', background: 'rgba(255,255,255,0.03)',
                                    borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)'
                                }}>
                                    <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{skill.name}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                        <span style={{ color: 'var(--text-secondary)' }}>{skill.level}</span>
                                        <span style={{ color: '#34d399' }}>{skill.confidence}%</span>
                                    </div>
                                    <div style={{ marginTop: '0.75rem', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                                        <div style={{ width: `${skill.confidence}%`, height: '100%', background: 'var(--primary)', borderRadius: '2px' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Earned Badges Section (Hover for details) */}
                    {data.earnedBadges && data.earnedBadges.length > 0 && (
                        <section className="glass-panel" style={{ padding: '2rem', background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(236,72,153,0.05))' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <Award className="text-accent" />
                                <h2>Earned Badges</h2>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem' }}>
                                {data.earnedBadges.map((badge) => (
                                    <div key={badge.id} className="badge-card" style={{ position: 'relative', cursor: 'pointer' }}>
                                        {/* Badge Visual */}
                                        <div style={{
                                            padding: '1.5rem', background: 'rgba(255,255,255,0.05)',
                                            borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)',
                                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
                                            minWidth: '160px'
                                        }}>
                                            <div style={{
                                                width: '60px', height: '60px', borderRadius: '50%',
                                                background: 'linear-gradient(135deg, #ffd700, #f59e0b)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                boxShadow: '0 0 20px rgba(245, 158, 11, 0.4)'
                                            }}>
                                                <CheckCircle size={32} color="white" />
                                            </div>
                                            <div style={{ textAlign: 'center' }}>
                                                <div style={{ fontWeight: 'bold', color: '#ffd700' }}>{badge.name}</div>
                                                <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>{badge.tier} Tier</div>
                                            </div>
                                        </div>

                                        {/* Hover Tooltip / Details Card */}
                                        <div className="badge-tooltip" style={{
                                            position: 'absolute', top: '110%', left: '50%', transform: 'translateX(-50%)',
                                            width: '240px', padding: '1rem', background: 'var(--bg-secondary)',
                                            border: '1px solid var(--primary)', borderRadius: '12px',
                                            zIndex: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                                            opacity: 0, visibility: 'hidden', transition: 'all 0.2s',
                                            pointerEvents: 'none'
                                        }}>
                                            <div style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--text-accent)' }}>
                                                Verified by {badge.issuer}
                                            </div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                                {badge.description}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid var(--glass-border)' }}>
                                                <div>License: {badge.licenseId}</div>
                                                <div>Date: {badge.date}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Hover CSS (Inline for simplicity) */}
                            <style>{`
                                .badge-card:hover .badge-tooltip {
                                    opacity: 1;
                                    visibility: visible;
                                    top: 105%;
                                }
                                .badge-card:hover {
                                    transform: translateY(-5px);
                                    transition: transform 0.2s;
                                }
                            `}</style>
                        </section>
                    )}

                    {/* Skill Gaps Section (New) */}
                    {data.skillGaps && data.skillGaps.length > 0 && (
                        <section className="glass-panel" style={{ padding: '2rem', borderLeft: '4px solid #ef4444' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{
                                    width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.2)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    <Brain size={18} className="text-red-400" color="#ef4444" />
                                </div>
                                <h2>Skill Gaps Identified</h2>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                                {data.skillGaps.map((gap, idx) => (
                                    <div key={idx} style={{
                                        padding: '1rem', background: 'rgba(239, 68, 68, 0.05)',
                                        borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.1)'
                                    }}>
                                        <div style={{ fontWeight: 600, color: '#fca5a5', marginBottom: '0.25rem' }}>{gap.name}</div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{gap.reason}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Job Matches Preview */}
                    <section className="glass-panel" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <Briefcase className="text-secondary" />
                                <h2>Matched Opportunities</h2>
                            </div>
                            <Link to="/jobs" className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>View All Jobs</Link>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {data.matchedJobs.map(job => (
                                <div key={job.id} style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    padding: '1.25rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px',
                                    borderLeft: '4px solid var(--secondary)'
                                }}>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem' }}>{job.title}</h4>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{job.company} • {job.salary}</div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontWeight: 'bold', color: 'var(--text-accent)' }}>{job.matchPercent}% Match</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Based on skills</div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <a
                                                href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(job.title)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-primary"
                                                style={{ padding: '0.5rem 1rem', textDecoration: 'none' }}
                                            >
                                                Apply (LinkedIn)
                                            </a>
                                            <a
                                                href={`https://www.naukri.com/${job.title.toLowerCase().replace(/ /g, '-')}-jobs`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-outline"
                                                style={{ padding: '0.5rem 1rem', textDecoration: 'none' }}
                                            >
                                                Naukri
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                </div>

                {/* Sidebar: Assessments */}
                <div>
                    <section className="glass-panel" style={{ padding: '2rem', height: '100%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <Brain className="text-primary" />
                            <h3>Recommended Actions</h3>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                            Based on your code analysis, complete these checks to earn Gold Badges.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {data.recommendedAssessments.map(assessment => (
                                <div key={assessment.id} style={{
                                    padding: '1.25rem', background: 'rgba(99, 102, 241, 0.1)',
                                    borderRadius: '12px', border: '1px solid rgba(99, 102, 241, 0.3)'
                                }}>
                                    <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{assessment.title}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                                        {assessment.difficulty} • {assessment.estimatedTime}
                                    </div>
                                    <button
                                        onClick={() => navigate('/assessment/1')}
                                        className="btn btn-primary"
                                        style={{ width: '100%', fontSize: '0.9rem', padding: '0.6rem' }}
                                    >
                                        Take Assessment
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
}
