import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../api';

function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await loginUser(form);
            if (res.data.token) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('name', res.data.name);
                navigate('/diagnosis');
            } else {
                setError(res.data.message);
            }
        } catch (err) {
            setError('Login failed. Please try again.');
        }
        setLoading(false);
    };

    return (
        <div style={styles.container}>
            {/* Left Panel */}
            <div style={styles.leftPanel}>
                <div style={styles.leftContent}>
                    <div style={styles.logoCircle}>🏥</div>
                    <h1 style={styles.brandName}>MediAI</h1>
                    <p style={styles.brandTagline}>Your AI-powered personal health assistant</p>
                    <div style={styles.features}>
                        <div style={styles.featureItem}>✅ Instant AI Diagnosis</div>
                        <div style={styles.featureItem}>✅ Powered by Gemini AI</div>
                        <div style={styles.featureItem}>✅ Track Health History</div>
                        <div style={styles.featureItem}>✅ Safe & Secure</div>
                    </div>
                </div>
            </div>

            {/* Right Panel */}
            <div style={styles.rightPanel}>
                <div style={styles.card}>
                    <h2 style={styles.title}>Welcome Back 👋</h2>
                    <p style={styles.subtitle}>Login to access your health dashboard</p>

                    {error && (
                        <div style={styles.errorBox}>
                            ⚠️ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Email Address</label>
                            <input
                                style={styles.input}
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Password</label>
                            <input
                                style={styles.input}
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button style={loading ? styles.buttonLoading : styles.button} type="submit" disabled={loading}>
                            {loading ? '⏳ Logging in...' : 'Login →'}
                        </button>
                    </form>

                    <div style={styles.divider}>
                        <span style={styles.dividerText}>Don't have an account?</span>
                    </div>

                    <Link to="/register" style={styles.registerLink}>
                        Create a free account
                    </Link>

                    <p style={styles.disclaimer}>
                        ⚕️ MediAI is for informational purposes only. Always consult a doctor.
                    </p>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
    },
    leftPanel: {
        flex: 1,
        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #06b6d4 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
    },
    leftContent: {
        color: 'white',
        textAlign: 'center',
    },
    logoCircle: {
        fontSize: '64px',
        marginBottom: '16px',
    },
    brandName: {
        fontSize: '48px',
        fontWeight: 'bold',
        margin: '0 0 8px 0',
        color: 'white',
    },
    brandTagline: {
        fontSize: '18px',
        opacity: 0.9,
        marginBottom: '40px',
    },
    features: {
        textAlign: 'left',
        display: 'inline-block',
    },
    featureItem: {
        fontSize: '16px',
        marginBottom: '12px',
        opacity: 0.95,
    },
    rightPanel: {
        flex: 1,
        backgroundColor: '#f8fafc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
    },
    card: {
        backgroundColor: 'white',
        padding: '48px',
        borderRadius: '16px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '420px',
    },
    title: {
        fontSize: '28px',
        fontWeight: 'bold',
        color: '#1e293b',
        margin: '0 0 8px 0',
    },
    subtitle: {
        color: '#64748b',
        marginBottom: '32px',
        fontSize: '15px',
    },
    errorBox: {
        backgroundColor: '#fee2e2',
        color: '#dc2626',
        padding: '12px 16px',
        borderRadius: '8px',
        marginBottom: '20px',
        fontSize: '14px',
    },
    inputGroup: {
        marginBottom: '20px',
    },
    label: {
        display: 'block',
        color: '#374151',
        fontWeight: '600',
        marginBottom: '8px',
        fontSize: '14px',
    },
    input: {
        width: '100%',
        padding: '12px 16px',
        borderRadius: '10px',
        border: '2px solid #e2e8f0',
        fontSize: '15px',
        boxSizing: 'border-box',
        outline: 'none',
        transition: 'border 0.2s',
    },
    button: {
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        marginTop: '8px',
        letterSpacing: '0.5px',
    },
    buttonLoading: {
        width: '100%',
        padding: '14px',
        background: '#94a3b8',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'not-allowed',
        marginTop: '8px',
    },
    divider: {
        textAlign: 'center',
        margin: '24px 0 16px',
    },
    dividerText: {
        color: '#94a3b8',
        fontSize: '14px',
    },
    registerLink: {
        display: 'block',
        textAlign: 'center',
        padding: '12px',
        border: '2px solid #2563eb',
        borderRadius: '10px',
        color: '#2563eb',
        textDecoration: 'none',
        fontWeight: '600',
        fontSize: '15px',
    },
    disclaimer: {
        textAlign: 'center',
        color: '#94a3b8',
        fontSize: '12px',
        marginTop: '24px',
    },
};

export default Login;