import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.scss';

const Navbar = ({ onSignInClick, onContactClick, onSupportClick, onLogoClick }) => {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div
                className="navbar-brand"
                onClick={() => onLogoClick('home')}
                onDoubleClick={() => user?.email === 'cephasprincely5@gmail.com' && onLogoClick('admin')}
                style={{ cursor: 'pointer' }}
            >
                <div className="brand-logo">A</div>
                <span className="brand-text">Aurallon</span>
            </div>
            <div className="navbar-left">
                <div className="nav-item">
                    <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>Products <span className="arrow"></span></a>
                </div>
                <div className="nav-item"><a href="#" className="nav-link">Solutions <span className="arrow"></span></a></div>
                <div className="nav-item"><a href="#" className="nav-link">Developers <span className="arrow"></span></a></div>
                <div className="nav-item"><a href="#" className="nav-link">Resources <span className="arrow"></span></a></div>
                <div className="nav-item"><a href="#" className="nav-link">Pricing <span className="arrow"></span></a></div>
            </div>
            <div className="navbar-right">
                <a href="#support" className="nav-link" onClick={(e) => { e.preventDefault(); onSupportClick(); }}>Support</a>
                {user ? (
                    <div className="user-profile-box">
                        <div className="user-identity" onClick={onLogoClick} style={{ cursor: 'pointer' }}>
                            <span className="user-avatar">{user.email[0].toUpperCase()}</span>
                            <span className="user-email">{user.email}</span>
                        </div>
                        <div className="user-actions">
                            <span className="action-link" onClick={() => onLogoClick('profile')}>History</span>
                            <button className="logout-link" onClick={logout}>Sign out</button>
                        </div>
                    </div>
                ) : (
                    <a href="#signin" className="nav-link" onClick={(e) => { e.preventDefault(); onSignInClick(); }}>Sign in</a>
                )}
                <button className="contact-sales-btn" onClick={onContactClick}>Contact sales</button>
            </div>
        </nav>
    );
};

export default Navbar;
