import React, { useState } from 'react';
import '../styles/AuthPage.scss';

const AuthPage = ({ onBack }) => {
    const [isSignUp, setIsSignUp] = useState(false);

    const toggleMode = () => {
        setIsSignUp(!isSignUp);
    };

    return (
        <div className={`auth-container ${isSignUp ? 'signup-mode' : ''}`}>
            <button className="back-btn" onClick={onBack}>← Back</button>

            <div className="auth-content">
                <div className="form-container">
                    <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
                    <p className="subtitle">
                        {isSignUp ? 'Enter your details to get started' : 'Please enter your details to sign in'}
                    </p>

                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className={`collapsible-input ${isSignUp ? 'expanded' : ''}`}>
                            <div className="input-group">
                                <label>Name</label>
                                <input type="text" placeholder="John Doe" />
                            </div>
                        </div>
                        <div className="input-group">
                            <label>Email</label>
                            <input type="email" placeholder="name@company.com" />
                        </div>
                        <div className="input-group">
                            <label>Password</label>
                            <input type="password" placeholder="••••••••" />
                        </div>

                        <button type="submit" className="submit-btn">
                            {isSignUp ? 'Sign Up' : 'Sign In'}
                        </button>
                    </form>

                    <div className="toggle-text">
                        <p>
                            {isSignUp ? "Already have an account? " : "Don't have an account? "}
                            <span onClick={toggleMode} className="toggle-link">
                                {isSignUp ? 'Sign in' : 'Sign up'}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
