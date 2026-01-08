import React, { useState } from 'react';
import '../styles/LandingPage.scss';

const LandingPage = ({ onGetStarted, onBookDemo }) => {
    const [showContactModal, setShowContactModal] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('cephas@aurallon.com');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="landing-page">
            <div className="landing-grid-bg"></div>

            <section className="hero-landing">
                <div className="landing-content">
                    <div className="badge">Trusted by Fortune 500 Enterprises</div>
                    <h1>Financial Document <br /><span className="gradient-text">Intelligence</span></h1>
                    <p className="hero-subtext">
                        The world's most advanced automated document processing platform.
                        Extract, normalize, and analyze unstructured financial data with Gemini 1.5 Pro.
                    </p>
                    <div className="cta-group">
                        <button className="primary-cta" onClick={onGetStarted}>Sign In to Dashboard</button>
                        <button
                            className="secondary-cta"
                            onClick={() => setShowContactModal(true)}
                        >
                            Request Access
                        </button>
                    </div>

                    <div className="stats-strip">
                        <div className="stat-item">
                            <span className="stat-value">99.9%</span>
                            <div className="stat-meta">
                                <span className="stat-label">Extraction Accuracy</span>
                                <span className="stat-desc">LLM-derived precision</span>
                            </div>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">&lt; 2s</span>
                            <div className="stat-meta">
                                <span className="stat-label">Latency Response</span>
                                <span className="stat-desc">Sub-second core engine</span>
                            </div>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">ISO</span>
                            <div className="stat-meta">
                                <span className="stat-label">Tier-1 Security</span>
                                <span className="stat-desc">Enterprise governance</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="intelligence-showcase">
                <div className="showcase-content">
                    <div className="showcase-visual">
                        <div className="transformation-engine">
                            <div className="source-doc">
                                <div className="doc-header"></div>
                                <div className="doc-body">
                                    <div className="doc-line"></div>
                                    <div className="doc-line short"></div>
                                    <div className="doc-line"></div>
                                </div>
                            </div>
                            <div className="engine-core">
                                <div className="pulse-ring"></div>
                                <div className="pulse-dot"></div>
                            </div>
                            <div className="target-schema">
                                <div className="schema-node">
                                    <span className="key">total:</span> <span className="val">$1,240.50</span>
                                </div>
                                <div className="schema-node">
                                    <span className="key">status:</span> <span className="val primary">"PAID"</span>
                                </div>
                                <div className="schema-node">
                                    <span className="key">tax:</span> <span className="val">18%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="showcase-text">
                        <h2>Institutional <span className="dim">Intelligence</span></h2>
                        <p>Our engine normalizes complex financial structures into actionable schema-compliant data in real-time.</p>
                        <ul className="capability-list">
                            <li>Multi-Currency Normalization</li>
                            <li>Automated Line-Item Reconciliation</li>
                            <li>Regulatory Compliance Mapping</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="features-grid">
                <div className="feature-item">
                    <div className="feature-icon">AI</div>
                    <h3>Proprietary Extraction</h3>
                    <p>Leveraging specialized financial tuning on Gemini 1.5 Pro for unmatched document understanding.</p>
                </div>
                <div className="feature-item">
                    <div className="feature-icon">SEC</div>
                    <h3>Protocol Security</h3>
                    <p>Encryption at rest and in transit with comprehensive JWT-based access control and audit trails.</p>
                </div>
                <div className="feature-item">
                    <div className="feature-icon">API</div>
                    <h3>Enterprise Ready</h3>
                    <p>Seamlessly integrate processed data into existing ERP and accounting systems via robust exports.</p>
                </div>
            </section>

            {showContactModal && (
                <div className="contact-modal-overlay" onClick={() => setShowContactModal(false)}>
                    <div className="contact-modal" onClick={e => e.stopPropagation()}>
                        <button className="close-modal" onClick={() => setShowContactModal(false)}>&times;</button>
                        <h3>Request Enterprise Access</h3>
                        <p>To ensure institutional security, Aurallon is currently limited to authorized personnel.</p>

                        <div className="contact-info-box">
                            <span className="label">Administrator Email</span>
                            <div className="email-row">
                                <code className="email-text">cephas@aurallon.com</code>
                                <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={handleCopyEmail}>
                                    {copied ? 'Copied!' : 'Copy'}
                                </button>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <a href="mailto:cephas@aurallon.com?subject=Aurallon Access Request" className="mailto-fallback">
                                Launch Desktop Mail Client
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LandingPage;
