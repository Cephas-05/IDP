import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from './context/AuthContext'
import './styles/main.scss'
import FileUpload from './components/FileUpload'
import Navbar from './components/Navbar'
import AuthPage from './components/AuthPage'
import ContactSales from './components/ContactSales'
import SupportPage from './components/SupportPage'
import BookDemo from './components/BookDemo'
import VerifyEmail from './components/VerifyEmail'

import ProfilePage from './components/ProfilePage'
import AdminDashboard from './components/AdminDashboard'
import LandingPage from './components/LandingPage'

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isResultShown, setIsResultShown] = useState(false);
  const { user, loading } = useAuth();

  const handleResultShow = useCallback((show) => {
    setIsResultShown(show);
  }, []);

  useEffect(() => {
    // Check for verification token in URL
    const params = new URLSearchParams(window.location.search);
    if (params.has('token')) {
      setCurrentPage('verify');
    }
  }, []);

  useEffect(() => {
    if (user && (currentPage === 'auth' || currentPage === 'verify')) {
      setCurrentPage('home');
    }
  }, [user, currentPage]);

  const navigateToAuth = () => setCurrentPage('auth');
  const navigateToHome = (page = 'home') => {
    setCurrentPage(page);
    setIsResultShown(false);
  };
  const navigateToContact = () => setCurrentPage('contact');
  const navigateToSupport = () => setCurrentPage('support');
  const navigateToBookDemo = () => setCurrentPage('book-demo');
  const navigateToProfile = () => setCurrentPage('profile');
  const navigateToAdmin = () => setCurrentPage('admin');

  if (loading) {
    return <div className="loading-screen">Authenticating secure session...</div>;
  }

  return (
    <>
      {currentPage !== 'auth' && (
        <Navbar
          onSignInClick={navigateToAuth}
          onContactClick={navigateToContact}
          onSupportClick={navigateToSupport}
          onLogoClick={(target) => {
            if (target === 'admin') navigateToAdmin();
            else if (user && target === 'profile') navigateToProfile();
            else navigateToHome();
          }}
        />
      )}

      {currentPage === 'home' && (
        user ? (
          <div className="app-container">
            <div className={`hero-section ${isResultShown ? 'on-results' : ''}`}>
              {!isResultShown && (
                <div className="hero-text">
                  <h1>Invoice Intelligence <span className="gradient-text">Dashboard</span></h1>
                  <p>Enterprise-grade document processing powered by Google Gemini 1.5 Pro. Securely extract and manage your financial data.</p>
                </div>
              )}
              <div className="hero-card">
                <FileUpload onResultShow={handleResultShow} />
              </div>
            </div>
          </div>
        ) : (
          <LandingPage onGetStarted={navigateToAuth} onBookDemo={navigateToBookDemo} />
        )
      )}

      {currentPage === 'profile' && <ProfilePage onBack={() => navigateToHome()} />}
      {currentPage === 'admin' && <AdminDashboard onBack={() => navigateToHome()} />}

      {currentPage === 'auth' && <AuthPage onBack={() => navigateToHome()} onSuccess={() => navigateToHome()} />}
      {currentPage === 'verify' && <VerifyEmail onBack={() => navigateToHome()} />}
      {currentPage === 'contact' && <ContactSales onBack={() => navigateToHome()} />}
      {currentPage === 'book-demo' && <BookDemo onBack={() => navigateToHome()} />}
    </>
  )
}

export default App
