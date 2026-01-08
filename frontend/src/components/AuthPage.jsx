import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/AuthPage.scss';

const AuthPage = ({ onBack, onSuccess }) => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    const { login } = useAuth();

    const toggleMode = () => {
        setIsSignUp(!isSignUp);
        setError(null);
        setMessage(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setMessage(null);

        const endpoint = isSignUp ? '/register' : '/login';
        const url = `http://localhost:8005${endpoint}`;

        try {
            let response;
            if (isSignUp) {
                response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
            } else {
                // OAuth2 Password Flow uses form data
                const formData = new URLSearchParams();
                formData.append('username', email); // backend expects username for email
                formData.append('password', password);

                response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: formData
                });
            }

            const data = await response.json();

            if (response.ok) {
                if (isSignUp) {
                    setMessage("Account created successfully. Please sign in with your credentials.");
                    setIsSignUp(false); // Switch to login mode
                    setEmail('');
                    setPassword('');
                } else {
                    login(data.access_token);
                    if (onSuccess) onSuccess();
                }
            } else {
                setError(data.detail || "Something went wrong, darling.");
            }
        } catch (err) {
            setError("Cannot reach the server. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <button className="back-btn" onClick={onBack}>
                <span>&larr;</span> Back to Home
            </button>

            <div className="auth-content">
                <div className="form-container">
                    <h2>Welcome Back</h2>
                    <p className="subtitle">Sign in to access your enterprise dashboard.</p>

                    {error && <div className="auth-error-msg">{error}</div>}
                    {message && <div className="auth-success-msg">{message}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="name@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label>Secret Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="submit-btn" disabled={loading}>
                            {loading ? 'Processing...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="toggle-text">
                        <p style={{ marginTop: '20px', color: '#94a3b8', fontSize: '0.9rem' }}>Don't have an account?</p>
                        <a
                            href="mailto:cephas@aurallon.com?subject=Aurallon Access Request"
                            className="toggle-link"
                            style={{
                                textDecoration: 'none',
                                display: 'inline-block',
                                marginTop: '8px',
                                color: '#6366f1',
                                borderBottom: '1px solid #6366f1',
                                fontWeight: '700'
                            }}
                        >
                            Contact cephas@aurallon.com for Access
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
