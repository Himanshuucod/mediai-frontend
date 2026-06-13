import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistory } from '../api';

function History() {
    const navigate = useNavigate();
    const name = localStorage.getItem('name');
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expanded, setExpanded] = useState(null);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const res = await getHistory();
            setHistory(res.data.reverse());
        } catch (err) {
            console.error('Failed to fetch history');
        }
        setLoading(false);
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const parseAiResponse = (aiResponse) => {
        try {
            return JSON.parse(aiResponse);
        } catch {
            return null;
        }
    };

    const getSeverityColor = (severity) => {
        if (severity === 'High') return { bg: '#fee2e2', color: '#dc2626' };
        if (severity === 'Medium') return { bg: '#fef3c7', color: '#d97706' };
        return { bg: '#dcfce7', color: '#16a34a' };
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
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
                    <button style={styles.navBtn} onClick={() => navigate('/diagnosis')}>
                        🔍 New Diagnosis
                    </button>
                    <button style={styles.logoutBtn} onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>

            <div style={styles.content}>
                {/* Hero */}
                <div style={styles.hero}>
                    <h2 style={styles.heroTitle}>📋 Diagnosis History</h2>
                    <p style={styles.heroSubtitle}>View all your past AI-powered diagnoses</p>
                </div>

                {/* Stats */}
                {!loading && history.length > 0 && (
                    <div style={styles.statsRow}>
                        <div style={styles.statCard}>
                            <div style={styles.statNumber}>{history.length}</div>
                            <div style={styles.statLabel}>Total Diagnoses</div>
                        </div>
                        <div style={styles.statCard}>
                            <div style={styles.statNumber}>
                                {history.filter(h => {
                                    const p = parseAiResponse(h.aiResponse);
                                    return p && p.conditions.some(c => c.severity === 'High');
                                }).length}
                            </div>
                            <div style={styles.statLabel}>High Severity</div>
                        </div>
                        <div style={styles.statCard}>
                            <div style={styles.statNumber}>
                                {history.length > 0 ? formatDate(history[0].createdAt).split(',')[0] : '-'}
                            </div>
                            <div style={styles.statLabel}>Latest Diagnosis</div>
                        </div>
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div style={styles.loadingCard}>
                        <div style={styles.loadingEmoji}>⏳</div>
                        <p>Loading your diagnosis history...</p>
                    </div>
                )}

                {/* Empty */}
                {!loading && history.length === 0 && (
                    <div style={styles.emptyCard}>
                        <div style={styles.emptyEmoji}>🏥</div>
                        <h3 style={styles.emptyTitle}>No diagnoses yet</h3>
                        <p style={styles.emptySubtitle}>Get your first AI diagnosis to see it here</p>
                        <button style={styles.button} onClick={() => navigate('/diagnosis')}>
                            🔍 Get First Diagnosis
                        </button>
                    </div>
                )}

                {/* History List */}
                {history.map((item, index) => {
                    const parsed = parseAiResponse(item.aiResponse);
                    const isExpanded = expanded === index;
                    const topCondition = parsed && parsed.conditions[0];

                    return (
                        <div key={index} style={styles.card}>
                            {/* Card Header */}
                            <div
                                style={styles.cardHeader}
                                onClick={() => setExpanded(isExpanded ? null : index)}
                            >
                                <div style={styles.cardHeaderLeft}>
                                    <div style={styles.indexBadge}>#{history.length - index}</div>
                                    <div>
                                        <div style={styles.cardDate}>📅 {formatDate(item.createdAt)}</div>
                                        <div style={styles.cardSymptoms}>🤒 {item.symptoms}</div>
                                    </div>
                                </div>
                                <div style={styles.cardHeaderRight}>
                                    {topCondition && (
                                        <span style={{
                                            ...styles.severityBadge,
                                            backgroundColor: getSeverityColor(topCondition.severity).bg,
                                            color: getSeverityColor(topCondition.severity).color,
                                        }}>
                                            {topCondition.severity} Risk
                                        </span>
                                    )}
                                    <span style={styles.expandIcon}>
                                        {isExpanded ? '▲' : '▼'}
                                    </span>
                                </div>
                            </div>

                            {/* Expanded Content */}
                            {isExpanded && parsed && (
                                <div style={styles.expandedContent}>
                                    <div style={styles.metaRow}>
                                        <span style={styles.metaItem}>⏱ {item.duration}</span>
                                        <span style={styles.metaItem}>⚠️ Allergies: {item.allergies || 'None'}</span>
                                    </div>

                                    {/* Conditions */}
                                    <h4 style={styles.sectionTitle}>🩺 Diagnosed Conditions</h4>
                                    {parsed.conditions.map((c, i) => {
                                        const colors = getSeverityColor(c.severity);
                                        return (
                                            <div key={i} style={styles.conditionCard}>
                                                <div style={styles.conditionTop}>
                                                    <span style={styles.conditionName}>{c.name}</span>
                                                    <div style={styles.conditionRight}>
                                                        <span style={styles.conditionProb}>{c.probability}%</span>
                                                        <span style={{
                                                            ...styles.badge,
                                                            backgroundColor: colors.bg,
                                                            color: colors.color,
                                                        }}>{c.severity}</span>
                                                    </div>
                                                </div>
                                                <div style={styles.progressBg}>
                                                    <div style={{
                                                        ...styles.progressFill,
                                                        width: `${c.probability}%`,
                                                        backgroundColor: colors.color,
                                                    }}></div>
                                                </div>
                                                <p style={styles.conditionDesc}>{c.description}</p>
                                            </div>
                                        );
                                    })}

                                    {/* Medicines */}
                                    <h4 style={styles.sectionTitle}>💊 Medicines</h4>
                                    {parsed.medicines.map((m, i) => (
                                        <div key={i} style={styles.listItem}>💊 {m}</div>
                                    ))}

                                    {/* Disclaimer */}
                                    <div style={styles.disclaimer}>
                                        ⚕️ {parsed.disclaimer}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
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
    hero: { textAlign: 'center', marginBottom: '32px' },
    heroTitle: { fontSize: '32px', fontWeight: 'bold', color: '#1e293b', margin: '0 0 8px 0' },
    heroSubtitle: { color: '#64748b', fontSize: '16px' },
    statsRow: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '16px',
        marginBottom: '24px',
    },
    statCard: {
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '12px',
        textAlign: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    },
    statNumber: { fontSize: '28px', fontWeight: 'bold', color: '#2563eb', marginBottom: '4px' },
    statLabel: { color: '#64748b', fontSize: '14px' },
    loadingCard: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '16px',
        textAlign: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    },
    loadingEmoji: { fontSize: '48px', marginBottom: '16px' },
    emptyCard: {
        backgroundColor: 'white',
        padding: '60px 40px',
        borderRadius: '16px',
        textAlign: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    },
    emptyEmoji: { fontSize: '64px', marginBottom: '16px' },
    emptyTitle: { color: '#1e293b', fontSize: '24px', marginBottom: '8px' },
    emptySubtitle: { color: '#64748b', marginBottom: '24px' },
    button: {
        padding: '12px 24px',
        background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        marginBottom: '16px',
        overflow: 'hidden',
    },
    cardHeader: {
        padding: '20px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        cursor: 'pointer',
        borderBottom: '1px solid #f1f5f9',
    },
    cardHeaderLeft: { display: 'flex', alignItems: 'center', gap: '16px' },
    indexBadge: {
        backgroundColor: '#dbeafe',
        color: '#2563eb',
        padding: '8px 12px',
        borderRadius: '10px',
        fontWeight: 'bold',
        fontSize: '14px',
    },
    cardDate: { color: '#64748b', fontSize: '13px', marginBottom: '4px' },
    cardSymptoms: { color: '#1e293b', fontWeight: '600', fontSize: '15px' },
    cardHeaderRight: { display: 'flex', alignItems: 'center', gap: '12px' },
    severityBadge: {
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '13px',
        fontWeight: '600',
    },
    expandIcon: { color: '#94a3b8', fontSize: '14px' },
    expandedContent: { padding: '24px' },
    metaRow: { display: 'flex', gap: '24px', marginBottom: '20px' },
    metaItem: { color: '#64748b', fontSize: '14px' },
    sectionTitle: { color: '#1e293b', marginBottom: '12px', marginTop: '20px' },
    conditionCard: {
        backgroundColor: '#f8fafc',
        padding: '16px',
        borderRadius: '10px',
        marginBottom: '12px',
        border: '1px solid #e2e8f0',
    },
    conditionTop: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8px',
    },
    conditionName: { fontWeight: 'bold', color: '#1e293b', fontSize: '15px' },
    conditionRight: { display: 'flex', alignItems: 'center', gap: '8px' },
    conditionProb: { color: '#64748b', fontSize: '14px', fontWeight: 'bold' },
    badge: {
        padding: '2px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
    },
    progressBg: {
        backgroundColor: '#e2e8f0',
        borderRadius: '10px',
        height: '6px',
        marginBottom: '10px',
    },
    progressFill: {
        height: '100%',
        borderRadius: '10px',
    },
    conditionDesc: { color: '#475569', fontSize: '14px', margin: 0 },
    listItem: {
        padding: '10px 0',
        borderBottom: '1px solid #f1f5f9',
        color: '#475569',
        fontSize: '14px',
    },
    disclaimer: {
        backgroundColor: '#f0f9ff',
        border: '1px solid #bae6fd',
        padding: '16px',
        borderRadius: '10px',
        color: '#0c4a6e',
        fontSize: '13px',
        marginTop: '20px',
    },
};

export default History;