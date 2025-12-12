import React, { useState, useRef } from 'react';
import '../styles/FileUpload.scss';

const FileUpload = () => {
    const [selectedIdentifier, setSelectedIdentifier] = useState(null);
    const [files, setFiles] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showBlank, setShowBlank] = useState(false);
    const inputRef = useRef(null);

    const handleFileChange = (e) => {
        const fileList = e.target.files;
        if (!fileList || fileList.length === 0) return;

        let totalSize = 0;
        let folderName = '';

        if (fileList[0].webkitRelativePath) {
            const parts = fileList[0].webkitRelativePath.split('/');
            if (parts.length > 0) {
                folderName = parts[0];
            }
        } else {
            folderName = fileList[0].name;
        }

        for (let i = 0; i < fileList.length; i++) {
            totalSize += fileList[i].size;
        }

        const MAX_SIZE = 5 * 1024 * 1024;

        if (totalSize > MAX_SIZE) {
            setError(`Total size (${(totalSize / 1024 / 1024).toFixed(2)} MB) exceeds 5MB limit.`);
            if (inputRef.current) inputRef.current.value = '';
            setSelectedIdentifier(null);
            setFiles(null);
            return;
        }

        setError('');
        setFiles(fileList);
        setSelectedIdentifier(folderName || "Selected Items");
        setIsSubmitted(false);
    };

    const handleSubmit = () => {
        if (!files) {
            setError("Please select a folder first.");
            return;
        }

        setIsLoading(true);
        // Simulate upload process for 20 seconds
        setTimeout(() => {
            setIsLoading(false);
            setShowBlank(true);
            setIsSubmitted(true);
        }, 20000);
    };

    const handleRemove = () => {
        setFiles(null);
        setSelectedIdentifier(null);
        setIsSubmitted(false);
        setError('');
        setIsLoading(false);
        setShowBlank(false);
        if (inputRef.current) inputRef.current.value = '';
    };

    if (showBlank) {
        return (
            <div className="file-upload-container">
                <button className="back-btn" onClick={handleRemove}>
                    ← Back
                </button>
                <div className="blank-screen">
                    {/* Blank screen for future purpose */}
                </div>
            </div>
        );
    }

    return (
        <div className="file-upload-container">
            <h2>Upload Data</h2>

            {isLoading ? (
                <div className="loading-screen">
                    <div className="spinner"></div>
                    <p>Uploading your data...</p>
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
                            <p className="limit-info">Max size: 5MB</p>
                        </div>
                    )}

                    {error && <p className="error-msg">{error}</p>}

                    {!isSubmitted && (
                        <button
                            className="submit-btn default"
                            onClick={handleSubmit}
                            disabled={!files}
                        >
                            Upload {selectedIdentifier && selectedIdentifier !== "Selected Items" ? (selectedIdentifier.includes('.') || selectedIdentifier.includes('Files') ? "Files" : "Folder") : "Data"}
                        </button>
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
