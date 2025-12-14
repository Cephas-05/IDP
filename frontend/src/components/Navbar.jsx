import React from 'react';
import '../styles/Navbar.scss';

const Navbar = ({ onSignInClick, onContactClick, onSupportClick }) => {
    return (
        <nav className="navbar">
            <div className="navbar-left">
                <div className="nav-item">
                    <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>Products <span className="arrow"></span></a>
                    <div className="dropdown-menu">
                        <div className="dropdown-column">text1</div>
                        <div className="dropdown-column">text2</div>
                        <div className="dropdown-column">text3</div>
                    </div>
                </div>
                <div className="nav-item">
                    <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>Solutions <span className="arrow"></span></a>
                    <div className="dropdown-menu">
                        <div className="dropdown-column">text1</div>
                        <div className="dropdown-column">text2</div>
                        <div className="dropdown-column">text3</div>
                    </div>
                </div>
                <div className="nav-item">
                    <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>Developers <span className="arrow"></span></a>
                    <div className="dropdown-menu">
                        <div className="dropdown-column">text1</div>
                        <div className="dropdown-column">text2</div>
                        <div className="dropdown-column">text3</div>
                    </div>
                </div>
                <div className="nav-item">
                    <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>Resources <span className="arrow"></span></a>
                    <div className="dropdown-menu">
                        <div className="dropdown-column">text1</div>
                        <div className="dropdown-column">text2</div>
                        <div className="dropdown-column">text3</div>
                    </div>
                </div>
                <div className="nav-item">
                    <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>Pricing <span className="arrow"></span></a>
                    <div className="dropdown-menu">
                        <div className="dropdown-column">text1</div>
                        <div className="dropdown-column">text2</div>
                        <div className="dropdown-column">text3</div>
                    </div>
                </div>
            </div>
            <div className="navbar-right">
                <a href="#support" className="nav-link" onClick={(e) => { e.preventDefault(); onSupportClick(); }}>Support</a>
                <a href="#signin" className="nav-link" onClick={(e) => { e.preventDefault(); onSignInClick(); }}>Sign in</a>
                <button className="contact-sales-btn" onClick={onContactClick}>Contact sales</button>
            </div>
        </nav>
    );
};

export default Navbar;
