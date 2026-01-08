import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/FileUpload.scss';

const FileUpload = ({ onResultShow }) => {
    const { user, token } = useAuth();
    const [selectedIdentifier, setSelectedIdentifier] = useState(null);
    const [files, setFiles] = useState([]);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showBlank, setShowBlank] = useState(false);
    const [invoices, setInvoices] = useState([]);

    const inputRef = useRef(null);

    useEffect(() => {
        if (onResultShow) {
            onResultShow(showBlank);
        }
    }, [showBlank, onResultShow]);

    const handleFileChange = (e) => {
        if (!user) {
            setError("Please sign in to upload and process documents.");
            return;
        }

        const fileList = e.target.files;
        if (!fileList || fileList.length === 0) return;

        const newFiles = Array.from(fileList);
        let currentTotalSize = 0;
        newFiles.forEach(f => currentTotalSize += f.size);

        const MAX_SIZE = 20 * 1024 * 1024;

        if (currentTotalSize > MAX_SIZE) {
            setError(`Total size (${(currentTotalSize / 1024 / 1024).toFixed(2)} MB) exceeds 20MB limit.`);
            if (inputRef.current) inputRef.current.value = '';
            e.target.value = '';
            return;
        }

        setError('');

        let folderName = '';
        if (newFiles[0].webkitRelativePath) {
            const parts = newFiles[0].webkitRelativePath.split('/');
            if (parts.length > 0) folderName = parts[0];
        } else {
            folderName = newFiles[0].name;
        }

        setFiles(newFiles);
        setSelectedIdentifier(folderName || "Selected Items");
        setIsSubmitted(false);

        // Reset input so the same file can be selected again
        e.target.value = '';
    };

    const removeFile = (indexToRemove) => {
        const updatedFiles = files.filter((_, index) => index !== indexToRemove);
        setFiles(updatedFiles);
        if (updatedFiles.length === 0) {
            setFiles([]);
            setSelectedIdentifier(null);
            if (inputRef.current) inputRef.current.value = '';
        }
    };

    const handleSubmit = async () => {
        if (!user) {
            setError("Access Denied. You must be signed in to perform this action.");
            return;
        }

        if (files.length === 0) {
            setError("Please select a folder or files first.");
            return;
        }

        setIsLoading(true);
        setError('');

        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append('files', files[i]);
        }

        try {
            const response = await fetch('http://localhost:8005/upload', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ detail: 'Upload failed' }));
                throw new Error(errorData.detail || `Server error: ${response.status}`);
            }

            const data = await response.json();
            setIsLoading(false);
            setInvoices(data);
            setShowBlank(true);
            setIsSubmitted(true);
        } catch (err) {
            console.error("Upload error:", err);
            setError('Upload failed: ' + err.message);
            setIsLoading(false);
        }
    };

    const handleRemove = () => {
        setFiles([]);
        setSelectedIdentifier(null);
        setIsSubmitted(false);
        setError('');
        setIsLoading(false);
        setShowBlank(false);
        if (inputRef.current) inputRef.current.value = '';
    };

    if (showBlank) {
        return (
            <div className="file-upload-container wide">
                <button className="back-btn" onClick={handleRemove}>
                    ← Back to Upload
                </button>
                <div className="invoice-results">
                    {invoices && invoices.length > 0 ? (
                        <div className="invoices-container">
                            {invoices.map((invoice, idx) => (
                                <div key={idx} className="invoice-card">
                                    <div className="invoice-header">
                                        <div className="title-group">
                                            <h2>Invoice Details</h2>
                                            {invoice.source_filename && (
                                                <span className="source-tag">📄 {invoice.source_filename}</span>
                                            )}
                                        </div>
                                        <div className="date-badge">
                                            <span>Date:</span> {invoice.invoice_date || 'N/A'}
                                        </div>
                                    </div>

                                    <div className="party-details-grid">
                                        {/* Seller Card */}
                                        <div className="party-card seller">
                                            <div className="card-icon">🏢</div>
                                            <h3>Seller Information</h3>
                                            <div className="details">
                                                <p className="name">{invoice.seller?.name || 'N/A'}</p>
                                                {invoice.seller?.address && <p className="address">{invoice.seller.address}</p>}
                                                {invoice.seller?.contact && <p className="contact">📞 {invoice.seller.contact}</p>}
                                            </div>
                                        </div>

                                        {/* Buyer Card */}
                                        <div className="party-card buyer">
                                            <div className="card-icon">👤</div>
                                            <h3>Buyer Information</h3>
                                            <div className="details">
                                                <p className="name">{invoice.buyer?.name || 'N/A'}</p>
                                                {invoice.buyer?.address && <p className="address">{invoice.buyer.address}</p>}
                                                {invoice.buyer?.contact && <p className="contact">📧 {invoice.buyer.contact}</p>}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Products Section */}
                                    < div className="products-section" >
                                        <h3>📦 Products & Services</h3>
                                        {
                                            invoice.products && invoice.products.length > 0 ? (
                                                <div className="table-responsive">
                                                    <table className="modern-table">
                                                        <thead>
                                                            <tr>
                                                                <th>Description</th>
                                                                <th className="text-right">Amount</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {invoice.products.map((product, index) => (
                                                                <tr key={index}>
                                                                    <td className="product-name">{product.name}</td>
                                                                    <td className="product-cost text-right">${Number(product.cost || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            ) : (
                                                <div className="empty-products">No line items found.</div>
                                            )
                                        }
                                    </div>

                                    {/* Summary Footer */}
                                    <div className="result-footer">
                                        <div className="total-display">
                                            <span className="label">Total Amount Due</span>
                                            <span className="amount">${Number(invoice.total_cost || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                        </div>
                                    </div>

                                    {/* Gemini Verification Tag (Subtle) */}
                                    {invoice.PROCESSED_BY_GEMINI && (
                                        <div className="verification-tag">
                                            Verified by Gemini AI
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="error-card">No data received. Please try again.</div>
                    )
                    }
                </div >
            </div >
        );
    }

    return (
        <div className="file-upload-container">
            <h2>Upload Data</h2>

            {isLoading ? (
                <div className="loading-screen institutional">
                    <div className="intelligence-scanner">
                        <div className="scanner-line"></div>
                    </div>
                    <div className="loading-stats">
                        <p className="status-main">Intelligence Transformation Active</p>
                        <p className="status-sub">Orchestrating parallel document analysis via Google Gemini 1.5 Pro...</p>
                        <div className="metrics-strip">
                            <span>Processing: {files.length} Unit(s)</span>
                            <span className="separator">|</span>
                            <span>Latency: Optimized</span>
                        </div>
                    </div>
                </div>
            ) : (
                <>
                    {!isSubmitted && (
                        <div className="upload-area">
                            <div className="upload-options">
                                <label htmlFor="file-upload" className="custom-file-upload option">
                                    <span className="icon">📄</span>
                                    <span className="text">Select Files</span>
                                </label>
                                <input
                                    id="file-upload"
                                    type="file"
                                    multiple
                                    onChange={handleFileChange}
                                    style={{ display: 'none' }}
                                    ref={inputRef}
                                />

                                <span className="divider">OR</span>

                                <label htmlFor="folder-upload" className="custom-file-upload option">
                                    <span className="icon">📂</span>
                                    <span className="text">Select Folder</span>
                                </label>
                                <input
                                    id="folder-upload"
                                    type="file"
                                    // @ts-ignore
                                    webkitdirectory=""
                                    directory=""
                                    multiple
                                    onChange={handleFileChange}
                                    style={{ display: 'none' }}
                                />
                            </div>
                            <p className="limit-info">Max size: 20MB</p>
                        </div>
                    )}

                    {error && <p className="error-msg">{error}</p>}

                    {!isSubmitted && (
                        <button
                            className="submit-btn default"
                            onClick={handleSubmit}
                            disabled={files.length === 0}
                        >
                            Upload {files.length > 1 ? `${files.length} Files` : (files.length === 1 ? (files[0].name.length > 20 ? files[0].name.substring(0, 20) + '...' : files[0].name) : "Data")}
                        </button>
                    )}

                    {!isSubmitted && files.length > 0 && (
                        <div className="file-list" style={{ marginTop: '20px', textAlign: 'left', maxWidth: '100%', margin: '20px auto', maxHeight: '300px', overflowY: 'auto' }}>
                            <h4 style={{ color: 'white', marginBottom: '10px' }}>Selected Files ({files.length}):</h4>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {files.map((file, index) => (
                                    <li key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '8px', background: 'rgba(255, 255, 255, 0.15)', padding: '8px 12px', borderRadius: '6px' }}>
                                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginRight: '10px', flex: 1 }}>{file.name}</span>
                                        <button
                                            onClick={() => removeFile(index)}
                                            style={{ background: 'rgba(255, 0, 0, 0.2)', border: 'none', color: '#ff6b6b', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                                            aria-label="Remove file"
                                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 0, 0, 0.4)'}
                                            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 0, 0, 0.2)'}
                                        >
                                            ×
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {isSubmitted && (
                        <>
                            <button className="submit-btn success">
                                ✓ Submitted
                            </button>
                            <div className="file-info">
                                <span>{selectedIdentifier}</span>
                                <button className="remove-btn" onClick={handleRemove} aria-label="Remove">
                                    ×
                                </button>
                            </div>
                        </>
                    )}
                </>
            )}
        </div>
    );
};


export default FileUpload;
