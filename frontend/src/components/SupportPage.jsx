import React from 'react';
import '../styles/SupportPage.scss';

const SupportPage = () => {
    return (
        <div className="support-page-container">
            <div className="support-content">
                <h1>How can we Help you</h1>
                <div className="search-container">
                    <input type="text" placeholder="Search for articles..." />
                    <button className="search-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SupportPage;
