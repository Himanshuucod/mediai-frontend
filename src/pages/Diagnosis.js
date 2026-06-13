import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { diagnose } from '../api';

function Diagnosis() {
    const navigate = useNavigate();
    const name = localStorage.getItem('name');
    const [form, setForm] = useState({
        age: '',
        gender: 'Male',
        weight: '',
        symptoms: '',
        duration: '',
        allergies: ''
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);
        try {
            const payload = {
                ...form,
                age: parseInt(form.age),
                weight: parseFloat(form.weight),
                symptoms: form.symptoms.split(',').map(s => s.trim()),
            };
            const res = await diagnose(payload);
            if (res.data.success) {
                setResult(res.data.result);
            } else {
                setError(res.data.message);
            }
        } catch (err) {
            setError('Diagnosis failed. Please try again.');
        }
        setLoading(false);
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const getSeverityColor = (severity) => {
        if (severity === 'High') return { bg: '#fee2e2', color: '#dc2626', bar: '#ef4444' };
        if (severity === 'Medium') return { bg: '#fef3c7', color: '#d97706', bar: '#f59e0b' };
        return { bg: '#dcfce7', color: '#16a34a', bar: '#22c55e' };
    };

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.headerLeft}>
                    <span style={styles.logo}>🏥</span>
                    <span style={styles.headerTitle}>MediAI</span>
                </div>
                <div style={styles.headerRight}>
                    <span style={styles.welcome}>👋 {name}</span>
                    <button style={styles.navBtn} onClick={() => navigate('/history')}>
                        📋 History
                    </button>
                    <button style={styles.logoutBtn} onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>

            <div style={styles.content}>

                {/* Hero */}
                <div style={styles.hero}>
                    <h2 style={styles.heroTitle}>AI-Powered Medical Diagnosis</h2>
                    <p style={styles.heroSubtitle}>Describe your symptoms and get instant insights powered by Gemini AI</p>
                </div>

                {/* Form Card */}
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>📋 Patient Information</h3>

                    <form onSubmit={handleSubmit}>
                        {/* Row 1 */}
                        <div style={styles.row}>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Age</label>
                                <input
                                    style={styles.input}
                                    type="number"
                                    name="age"
                                    placeholder="25"
                                    value={form.age}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Gender</label>
                                <select style={styles.input} name="gender" value={form.gender} onChange={handleChange}>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Weight (kg)</label>
                                <input
                                    style={styles.input}
                                    type="number"
                                    name="weight"
                                    placeholder="70"
                                    value={form.weight}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Symptoms */}
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>🤒 Symptoms <span style={styles.hint}>(separate with commas)</span></label>
                            <textarea
                                style={styles.textarea}
                                name="symptoms"
                                placeholder="e.g. headache, fever, runny nose, sore throat"
                                value={form.symptoms}
                                onChange={handleChange}
                                required
                            />
                            {/* Symptom tags */}
                            {form.symptoms && (
                                <div style={styles.tagContainer}>
                                    {form.symptoms.split(',').map((s, i) => s.trim() && (
                                        <span key={i} style={styles.tag}>{s.trim()}</span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Row 2 */}
                        <div style={styles.row}>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>⏱ Duration</label>
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="duration"
                                    placeholder="e.g. 2 days"
                                    value={form.duration}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>⚠️ Allergies</label>
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="allergies"
                                    placeholder="e.g. penicillin, or none"
                                    value={form.allergies}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <button style={loading ? styles.buttonLoading : styles.button} type="submit" disabled={loading}>
                            {loading ? (
                                <span>⏳ Analyzing your symptoms with Gemini AI...</span>
                            ) : (
                                <span>🔍 Get AI Diagnosis</span>
                            )}
                        </button>
                    </form>
                </div>

                {error && (
                    <div style={styles.errorBox}>⚠️ {error}</div>
                )}

                {/* Loading State */}
                {loading && (
                    <div style={styles.loadingCard}>
                        <div style={styles.loadingEmoji}>🤖</div>
                        <h3 style={styles.loadingTitle}>Gemini AI is analyzing your symptoms...</h3>
                        <p style={styles.loadingSubtitle}>This usually takes 3-5 seconds</p>
                        <div style={styles.loadingBar}>
                            <div style={styles.loadingBarFill}></div>
                        </div>
                    </div>
                )}

                {/* Results */}
                {result && (
                    <div>
                        {/* Success Banner */}
                        <div style={styles.successBanner}>
                            ✅ Diagnosis Complete — Results powered by Gemini AI
                        </div>

                        {/* Conditions */}
                        <div style={styles.card}>
                            <h3 style={styles.cardTitle}>🩺 Possible Conditions</h3>
                            {result.conditions.map((c, i) => {
                                const colors = getSeverityColor(c.severity);
                                return (
                                    <div key={i} style={styles.conditionCard}>
                                        <div style={styles.conditionTop}>
                                            <div>
                                                <span style={styles.conditionRank}>#{i + 1}</span>
                                                <span style={styles.conditionName}>{c.name}</span>
                                            </div>
                                            <span style={{
                                                ...styles.badge,
                                                backgroundColor: colors.bg,
                                                color: colors.color,
                                            }}>
                                                {c.severity} Risk
                                            </span>
                                        </div>

                                        {/* Probability Bar */}
                                        <div style={styles.probRow}>
                                            <span style={styles.probLabel}>Probability</span>
                                            <span style={styles.probPercent}>{c.probability}%</span>
                                        </div>
                                        <div style={styles.progressBg}>
                                            <div style={{
                                                ...styles.progressFill,
                                                width: `${c.probability}%`,
                                                backgroundColor: colors.bar,
                                            }}></div>
                                        </div>

                                        <p style={styles.conditionDesc}>{c.description}</p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Medicines + Remedies */}
                        <div style={styles.twoCol}>
                            <div style={styles.card}>
                                <h3 style={styles.cardTitle}>💊 Medicines</h3>
                                {result.medicines.map((m, i) => (
                                    <div key={i} style={styles.listItem}>
                                        <span style={styles.listDot}>💊</span>
                                        <span>{m}</span>
                                    </div>
                                ))}
                            </div>
                            <div style={styles.card}>
                                <h3 style={styles.cardTitle}>🏠 Home Remedies</h3>
                                {result.homeRemedies.map((r, i) => (
                                    <div key={i} style={styles.listItem}>
                                        <span style={styles.listDot}>🌿</span>
                                        <span>{r}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Warnings */}
                        <div style={styles.warningCard}>
                            <h3 style={styles.warningTitle}>⚠️ Warnings</h3>
                            {result.warnings.map((w, i) => (
                                <div key={i} style={styles.warningItem}>
                                    ⚠️ {w}
                                </div>
                            ))}
                        </div>

                        {/* Disclaimer */}
                        <div style={styles.disclaimerCard}>
                            ⚕️ <strong>Medical Disclaimer:</strong> {result.disclaimer}
                            <br /><br />
                            <strong>Please consult a qualified doctor before taking any medication.</strong>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', backgroundColor: '#f0f4f8' },
    header: {
        background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
        padding: '16px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
    },
    headerLeft: { display: 'flex', alignItems: 'center', gap: '12px' },
    logo: { fontSize: '28px' },
    headerTitle: { color: 'white', fontSize: '24px', fontWeight: 'bold' },
    headerRight: { display: 'flex', alignItems: 'center', gap: '16px' },
    welcome: { color: 'white', fontSize: '15px' },
    navBtn: {
        padding: '8px 16px',
        backgroundColor: 'rgba(255,255,255,0.2)',
        color: 'white',
        border: '1px solid rgba(255,255,255,0.4)',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
    },
    logoutBtn: {
        padding: '8px 16px',
        backgroundColor: '#ef4444',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
    },
    content: { maxWidth: '900px', margin: '0 auto', padding: '32px 16px' },
    hero: {
        textAlign: 'center',
        marginBottom: '32px',
    },
    heroTitle: {
        fontSize: '32px',
        fontWeight: 'bold',
        color: '#1e293b',
        margin: '0 0 8px 0',
    },
    heroSubtitle: {
        color: '#64748b',
        fontSize: '16px',
    },
    card: {
        backgroundColor: 'white',
        padding: '32px',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        marginBottom: '24px',
    },
    cardTitle: {
        fontSize: '20px',
        fontWeight: 'bold',
        color: '#1e293b',
        marginBottom: '24px',
        marginTop: 0,
    },
    row: { display: 'flex', gap: '16px' },
    inputGroup: { flex: 1, marginBottom: '20px' },
    label: {
        display: 'block',
        color: '#374151',
        fontWeight: '600',
        marginBottom: '8px',
        fontSize: '14px',
    },
    hint: { color: '#94a3b8', fontWeight: 'normal', fontSize: '12px' },
    input: {
        width: '100%',
        padding: '12px 16px',
        borderRadius: '10px',
        border: '2px solid #e2e8f0',
        fontSize: '15px',
        boxSizing: 'border-box',
        outline: 'none',
    },
    textarea: {
        width: '100%',
        padding: '12px 16px',
        borderRadius: '10px',
        border: '2px solid #e2e8f0',
        fontSize: '15px',
        boxSizing: 'border-box',
        minHeight: '100px',
        resize: 'vertical',
        outline: 'none',
    },
    tagContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginTop: '8px',
    },
    tag: {
        backgroundColor: '#dbeafe',
        color: '#2563eb',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '13px',
        fontWeight: '600',
    },
    button: {
        width: '100%',
        padding: '16px',
        background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '17px',
        fontWeight: '600',
        cursor: 'pointer',
        letterSpacing: '0.5px',
    },
    buttonLoading: {
        width: '100%',
        padding: '16px',
        background: '#94a3b8',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '17px',
        fontWeight: '600',
        cursor: 'not-allowed',
    },
    errorBox: {
        backgroundColor: '#fee2e2',
        color: '#dc2626',
        padding: '16px',
        borderRadius: '10px',
        marginBottom: '24px',
    },
    loadingCard: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '16px',
        textAlign: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        marginBottom: '24px',
    },
    loadingEmoji: { fontSize: '48px', marginBottom: '16px' },
    loadingTitle: { color: '#1e293b', marginBottom: '8px' },
    loadingSubtitle: { color: '#64748b', marginBottom: '24px' },
    loadingBar: {
        backgroundColor: '#e2e8f0',
        borderRadius: '10px',
        height: '8px',
        overflow: 'hidden',
    },
    loadingBarFill: {
        width: '60%',
        height: '100%',
        background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
        borderRadius: '10px',
        animation: 'pulse 1.5s ease-in-out infinite',
    },
    successBanner: {
        backgroundColor: '#dcfce7',
        color: '#16a34a',
        padding: '16px 24px',
        borderRadius: '10px',
        marginBottom: '24px',
        fontWeight: '600',
        fontSize: '15px',
    },
    conditionCard: {
        backgroundColor: '#f8fafc',
        padding: '20px',
        borderRadius: '12px',
        marginBottom: '16px',
        border: '1px solid #e2e8f0',
    },
    conditionTop: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
    },
    conditionRank: {
        backgroundColor: '#dbeafe',
        color: '#2563eb',
        padding: '2px 8px',
        borderRadius: '6px',
        fontSize: '13px',
        fontWeight: 'bold',
        marginRight: '10px',
    },
    conditionName: {
        fontWeight: 'bold',
        color: '#1e293b',
        fontSize: '16px',
    },
    badge: {
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '13px',
        fontWeight: '600',
    },
    probRow: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '6px',
    },
    probLabel: { color: '#64748b', fontSize: '14px' },
    probPercent: { color: '#1e293b', fontWeight: 'bold', fontSize: '14px' },
    progressBg: {
        backgroundColor: '#e2e8f0',
        borderRadius: '10px',
        height: '8px',
        marginBottom: '12px',
    },
    progressFill: {
        height: '100%',
        borderRadius: '10px',
        transition: 'width 0.5s ease',
    },
    conditionDesc: { color: '#475569', fontSize: '14px', margin: 0 },
    twoCol: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px',
        marginBottom: '0px',
    },
    listItem: {
        display: 'flex',
        gap: '10px',
        padding: '10px 0',
        borderBottom: '1px solid #f1f5f9',
        color: '#475569',
        fontSize: '14px',
        lineHeight: '1.5',
    },
    listDot: { flexShrink: 0 },
    warningCard: {
        backgroundColor: '#fff7ed',
        border: '1px solid #fed7aa',
        padding: '24px',
        borderRadius: '16px',
        marginBottom: '24px',
    },
    warningTitle: {
        color: '#c2410c',
        marginTop: 0,
        marginBottom: '16px',
    },
    warningItem: {
        color: '#9a3412',
        marginBottom: '10px',
        fontSize: '14px',
        lineHeight: '1.5',
    },
    disclaimerCard: {
        backgroundColor: '#f0f9ff',
        border: '1px solid #bae6fd',
        padding: '24px',
        borderRadius: '16px',
        color: '#0c4a6e',
        fontSize: '14px',
        lineHeight: '1.6',
        marginBottom: '24px',
    },
};

export default Diagnosis;