import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/FileUpload.scss'; // Re-using card styles for consistency

const ProfilePage = ({ onBack }) => {
    const { user, token } = useAuth();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedInvoice, setSelectedInvoice] = useState(null);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const response = await fetch('http://localhost:8005/history', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setHistory(data);
            }
        } catch (err) {
            console.error("History error:", err);
        } finally {
            setLoading(false);
        }
    };

    if (selectedInvoice) {
        return (
            <div className="app-container">
                <div className="file-upload-container detail-view" style={{ maxWidth: '900px' }}>
                    <button className="back-btn" onClick={() => setSelectedInvoice(null)}>&larr; Back to History</button>

                    <div className="detail-header">
                        <h2>Invoice Intelligence</h2>
                        <p className="subtitle">{selectedInvoice.source_filename}</p>
                    </div>

                    <div className="detail-sections" style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', width: '100%', flexWrap: 'wrap' }}>
                        <div className="entity-box" style={{ flex: 1, minWidth: '300px', background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                            <h4 style={{ color: '#a5b4fc', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px', marginBottom: '1rem' }}>Seller Details</h4>
                            <p style={{ fontSize: '1.1rem', fontWeight: '700' }}>{selectedInvoice.seller?.name || 'N/A'}</p>
                            <p style={{ opacity: 0.7, fontSize: '0.9rem', marginTop: '0.4rem' }}>{selectedInvoice.seller?.address || 'Address Hidden'}</p>
                        </div>

                        <div className="entity-box" style={{ flex: 1, minWidth: '300px', background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                            <h4 style={{ color: '#a5b4fc', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px', marginBottom: '1rem' }}>Buyer Details</h4>
                            <p style={{ fontSize: '1.1rem', fontWeight: '700' }}>{selectedInvoice.buyer?.name || 'N/A'}</p>
                            <p style={{ opacity: 0.7, fontSize: '0.9rem', marginTop: '0.4rem' }}>{selectedInvoice.buyer?.address || 'Address Hidden'}</p>
                        </div>
                    </div>

                    <div className="products-section" style={{ width: '100%', marginTop: '2rem' }}>
                        <h4 style={{ color: '#a5b4fc', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px', marginBottom: '1rem' }}>Processed Line Items</h4>
                        <div className="history-table-wrapper">
                            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                        <th style={{ padding: '1rem' }}>Product / Service</th>
                                        <th style={{ padding: '1rem', textAlign: 'right' }}>Cost</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {selectedInvoice.products.map((p, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <td style={{ padding: '1rem' }}>{p.name}</td>
                                            <td style={{ padding: '1rem', textAlign: 'right', fontWeight: '700' }}>$ {p.cost.toFixed(2)}</td>
                                        </tr>
                                    ))}
                                    <tr style={{ background: 'rgba(99, 102, 241, 0.1)' }}>
                                        <td style={{ padding: '1rem', fontWeight: '800' }}>Total Invoice Amount</td>
                                        <td style={{ padding: '1rem', textAlign: 'right', fontWeight: '900', color: '#a5b4fc', fontSize: '1.2rem' }}>$ {selectedInvoice.total_cost.toFixed(2)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="app-container">
            <div className="file-upload-container profile-container" style={{ maxWidth: '1000px' }}>
                <button className="back-btn" onClick={onBack}>&larr; Back to Extraction</button>

                <div className="profile-header">
                    <h2>Processed Documents</h2>
                    <p className="subtitle">View and manage previously processed files and their extracted details.</p>
                </div>

                <div className="history-grid" style={{ width: '100%', marginTop: '2rem' }}>
                    {loading ? (
                        <div className="loading-text">Loading processed documents...</div>
                    ) : history.length === 0 ? (
                        <div className="empty-state" style={{ textAlign: 'center', padding: '3rem', color: 'rgba(255,255,255,0.4)' }}>
                            <p>No processed documents found in your history.</p>
                        </div>
                    ) : (
                        <div className="history-table-wrapper" style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                        <th style={{ padding: '1rem' }}>Filename</th>
                                        <th style={{ padding: '1rem' }}>Date</th>
                                        <th style={{ padding: '1rem' }}>Total Cost</th>
                                        <th style={{ padding: '1rem' }}>Seller</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {history.map((inv, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.3s' }} className="history-row">
                                            <td style={{ padding: '1rem', color: '#a5b4fc', fontWeight: '600', cursor: 'pointer' }} onClick={() => setSelectedInvoice(inv)}>
                                                {inv.source_filename}
                                            </td>
                                            <td style={{ padding: '1rem' }}>{inv.invoice_date}</td>
                                            <td style={{ padding: '1rem', fontWeight: '800', color: '#a5b4fc' }}>$ {inv.total_cost.toFixed(2)}</td>
                                            <td style={{ padding: '1rem' }}>{inv.seller?.name || 'N/A'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .history-row:hover {
                    background: rgba(255, 255, 255, 0.03);
                }
                .profile-header {
                    text-align: center;
                }
            `}</style>
        </div>
    );
};

export default ProfilePage;
