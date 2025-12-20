import React, { useState } from 'react';
import './styles/main.scss'
import FileUpload from './components/FileUpload'
import Navbar from './components/Navbar'
import AuthPage from './components/AuthPage'
import ContactSales from './components/ContactSales'
import SupportPage from './components/SupportPage'
import BookDemo from './components/BookDemo'

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const [isResultShown, setIsResultShown] = useState(false);

  const navigateToAuth = () => setCurrentPage('auth');
  const navigateToHome = () => {
    setCurrentPage('home');
    setIsResultShown(false);
  };
  const navigateToContact = () => setCurrentPage('contact');
  const navigateToSupport = () => setCurrentPage('support');
  const navigateToBookDemo = () => setCurrentPage('book-demo');

  return (
    <>
      {currentPage === 'home' && (
        <>
          <div className="bg-animation">
            <div id="stars"></div>
            <div id="stars2"></div>
            <div id="stars3"></div>
          </div>
          <Navbar onSignInClick={navigateToAuth} onContactClick={navigateToContact} onSupportClick={navigateToSupport} />
          <div className="app-container">
            <div className={`hero-section ${isResultShown ? 'on-results' : ''}`}>
              {!isResultShown && (
                <div className="hero-text">
                  <h1>Financial infrastructure to grow your revenue</h1>
                  <p>Join millions of companies of all sizes that use our software to accept payments, send payouts, and manage their businesses online.</p>
                  <div className="hero-buttons">
                    <button className="start-now-btn" onClick={navigateToBookDemo}>Book a demo &rarr;</button>
                    <button className="contact-btn" onClick={navigateToContact}>Contact sales</button>
                  </div>
                </div>
              )}
              <div className="hero-card">
                <FileUpload onResultShow={(show) => setIsResultShown(show)} />
              </div>
            </div>
          </div>
        </>
      )}
      {currentPage === 'auth' && (
        <>
          <div className="bg-animation">
            <div id="stars"></div>
            <div id="stars2"></div>
            <div id="stars3"></div>
          </div>
          <AuthPage onBack={navigateToHome} />
        </>
      )}
      {currentPage === 'contact' && (
        <>
          <div className="bg-animation">
            <div id="stars"></div>
            <div id="stars2"></div>
            <div id="stars3"></div>
          </div>
          <ContactSales onBack={navigateToHome} />
        </>
      )}
      {currentPage === 'support' && (
        <>
          <div className="bg-animation">
            <div id="stars"></div>
            <div id="stars2"></div>
            <div id="stars3"></div>
          </div>
          <Navbar onSignInClick={navigateToAuth} onContactClick={navigateToContact} onSupportClick={navigateToSupport} />
          <SupportPage />
        </>
      )}
      {currentPage === 'book-demo' && (
        <>
          <div className="bg-animation">
            <div id="stars"></div>
            <div id="stars2"></div>
            <div id="stars3"></div>
          </div>
          <BookDemo onBack={navigateToHome} />
        </>
      )}
    </>
  )
}

export default App
