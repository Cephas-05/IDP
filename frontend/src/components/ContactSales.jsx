import React from 'react';
import '../styles/ContactSales.scss';

const ContactSales = ({ onBack }) => {
    return (
        <div className="contact-sales-container">
            <button className="back-btn" onClick={onBack}>← Back</button>

            <div className="contact-card">
                <h2>Let's get you to the right place</h2>
                <p className="subtitle">We just need a few quick details.</p>

                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="input-group">
                        <label>Work email</label>
                        <input type="email" placeholder="jane@example.com" />
                    </div>

                    <div className="input-group">
                        <label>Country/Region</label>
                        <select defaultValue="India">
                            <option value="India">India</option>
                            <option value="US">United States</option>
                            <option value="UK">United Kingdom</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="info-box">
                        <p>We're now available by invite only in India, and currently only supporting businesses with a focus on international expansion.</p>
                        <p>Please fill out this form, and we'll reach out to you if we're able to support you. If not, we'll be in touch when we're ready to open up access more broadly soon.</p>
                    </div>

                    <div className="row">
                        <div className="input-group">
                            <label>Job Level</label>
                            <select>
                                <option value="" disabled selected>Select a job level</option>
                                <option value="C-Level">C-Level</option>
                                <option value="VP">VP</option>
                                <option value="Director">Director</option>
                                <option value="Manager">Manager</option>
                                <option value="Individual Contributor">Individual Contributor</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Job Function</label>
                            <select>
                                <option value="" disabled selected>Select a job function</option>
                                <option value="Engineering">Engineering</option>
                                <option value="Product">Product</option>
                                <option value="Design">Design</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Sales">Sales</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Monthly Amount</label>
                        <select>
                            <option value="" disabled selected>Select an amount...</option>
                            <option value="<10k">&lt; $10k</option>
                            <option value="10k-50k">$10k - $50k</option>
                            <option value="50k-100k">$50k - $100k</option>
                            <option value=">100k">&gt; $100k</option>
                        </select>
                    </div>

                    <button type="submit" className="continue-btn">Continue</button>
                </form>
            </div>
        </div>
    );
};

export default ContactSales;
