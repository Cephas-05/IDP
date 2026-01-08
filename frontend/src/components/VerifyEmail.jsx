import React, { useEffect, useState } from 'react';
import '../styles/AuthPage.scss'; // Reuse styles

const VerifyEmail = ({ onBack }) => {
    const [status, setStatus] = useState('verifying');
    const [message, setMessage] = useState('Verifying your account...');

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get('token');
        if (!token) {
            setStatus('error');
            setMessage('Invalid or expired verification link.');
            return;
        }

        const verify = async () => {
            try {
                const response = await fetch(`http://localhost:8005/verify-email?token=${token}`);
                const data = await response.json();
                if (response.ok) {
                    setStatus('success');
                    setMessage("Account activated. You can now log in.");
                } else {
                    setStatus('error');
                    setMessage(data.detail || "Verification failed.");
                }
            } catch (err) {
                setStatus('error');
                setMessage("Server unreachable. Please try again later.");
            }
        };

        verify();
    }, [searchParams]);

    return (
        <div className="auth-container">
            <button className="back-btn" onClick={onBack}>← Back</button>
            <div className="auth-content">
                <div className="form-container">
                    <h2>Account Verification</h2>
                    <p className={`subtitle ${status}`}>
                        {message}
                    </p>
                    {status !== 'verifying' && (
                        <button className="submit-btn" onClick={onBack}>
                            Proceed to Vault
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VerifyEmail;
