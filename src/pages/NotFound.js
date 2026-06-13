import React from 'react';
import { useNavigate } from 'react-router-dom';

function NotFound() {
    const navigate = useNavigate();

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.emoji}>🏥</div>
                <h1 style={styles.code}>404</h1>
                <h2 style={styles.title}>Page Not Found</h2>
                <p style={styles.subtitle}>
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <div style={styles.buttons}>
                    <button style={styles.primaryBtn} onClick={() => navigate('/diagnosis')}>
                        🔍 Go to Diagnosis
                    </button>
                    <button style={styles.secondaryBtn} onClick={() => navigate('/login')}>
                        🔑 Go to Login
                    </button>
                </div>
                <p style={styles.brand}>🏥 MediAI — AI Powered Health Assistant</p>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #06b6d4 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
    },
    card: {
        backgroundColor: 'white',
        padding: '60px 48px',
        borderRadius: '20px',
        textAlign: 'center',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        maxWidth: '480px',
        width: '100%',
    },
    emoji: { fontSize: '64px', marginBottom: '16px' },
    code: {
        fontSize: '80px',
        fontWeight: 'bold',
        color: '#2563eb',
        margin: '0 0 8px 0',
        lineHeight: 1,
    },
    title: {
        fontSize: '28px',
        color: '#1e293b',
        margin: '0 0 12px 0',
    },
    subtitle: {
        color: '#64748b',
        fontSize: '16px',
        marginBottom: '32px',
        lineHeight: '1.6',
    },
    buttons: {
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        flexWrap: 'wrap',
    },
    primaryBtn: {
        padding: '12px 24px',
        background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    secondaryBtn: {
        padding: '12px 24px',
        backgroundColor: 'white',
        color: '#2563eb',
        border: '2px solid #2563eb',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    brand: {
        color: '#94a3b8',
        fontSize: '13px',
        marginTop: '32px',
    },
};

export default NotFound;