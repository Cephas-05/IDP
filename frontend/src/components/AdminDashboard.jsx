import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/AdminDashboard.scss';

const AdminDashboard = ({ onBack }) => {
    const { user, token } = useAuth();
    const [allHistory, setAllHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.is_admin) {
            fetchAdminHistory();
        }
    }, [user]);

    const fetchAdminHistory = async () => {
        try {
            const response = await fetch('http://localhost:8005/admin/history', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setAllHistory(data);
            }
        } catch (err) {
            console.error("Admin history error:", err);
        } finally {
            setLoading(false);
        }
    };

    // Group history by user 🔐
    const segregatedData = useMemo(() => {
        return allHistory.reduce((acc, item) => {
            const email = item.user_email || 'Unknown';
            if (!acc[email]) acc[email] = [];
            acc[email].push(item);
            return acc;
        }, {});
    }, [allHistory]);

    const handleExport = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(allHistory, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "platform_ledger_export.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    };

    // Authorization check: either is_admin flag or explicit master email 🔐
    const isAuthorized = user?.is_admin || user?.email === 'cephasprincely5@gmail.com';

    if (!isAuthorized) return (
        <div className="admin-console">
            <div className="console-header" style={{ textAlign: 'center', marginTop: '100px' }}>
                <h1 style={{ color: '#ef4444' }}>Unauthorized <span className="dim">Access</span></h1>
                <p className="subtitle">This terminal is restricted to authorized personnel only.</p>
                <button
                    className="back-btn"
                    onClick={onBack}
                    style={{ marginTop: '24px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '8px 24px', borderRadius: '4px', cursor: 'pointer' }}
                >
                    &larr; Return to Dashboard
                </button>
            </div>
        </div>
    );

    return (
        <div className="admin-console">
            <div className="console-header">
                <div className="header-top">
                    <button className="back-btn" onClick={onBack}>&larr; Platform</button>
                    <h1>Platform <span className="dim">Ledger</span></h1>
                    <button className="export-link" onClick={handleExport}>Master Export (JSON)</button>
                </div>
                <p className="subtitle">Secure institutional oversight of all platform-wide document transformations.</p>
            </div>

            <div className="console-content">
                {loading ? (
                    <div className="loading-state">Syncing institutional records...</div>
                ) : (
                    <div className="user-vaults">
                        {Object.keys(segregatedData).length === 0 ? (
                            <div className="empty-state">No transaction data available.</div>
                        ) : (
                            Object.entries(segregatedData).map(([email, items]) => (
                                <div key={email} className="user-vault">
                                    <div className="vault-header">
                                        <div className="user-info">
                                            <span className="user-dot"></span>
                                            <h3>{email}</h3>
                                        </div>
                                        <div className="vault-stats">
                                            <span className="stat-pill">{items.length} Transactions</span>
                                            <span className="stat-pill">Total: ${items.reduce((sum, i) => sum + i.total, 0).toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <div className="vault-table-wrapper">
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Date</th>
                                                    <th>Source Document</th>
                                                    <th>Metric (USD)</th>
                                                    <th>System Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {items.map((item, idx) => (
                                                    <tr key={idx}>
                                                        <td>{item.date}</td>
                                                        <td className="filename">{item.filename}</td>
                                                        <td className="amount">${item.total.toFixed(2)}</td>
                                                        <td><span className="status-tag">{item.status}</span></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
