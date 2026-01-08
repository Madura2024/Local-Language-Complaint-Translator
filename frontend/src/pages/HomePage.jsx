import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '4rem 2rem' }}>
                <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>
                    Local Language Complaint Translator
                </h1>

                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: '1.6' }}>
                    Empowering citizens to voice their concerns. <br />
                    Submit complaints in <strong>Tamil, Hindi, Telugu, Kannada, or Malayalam</strong> and get a government-ready formal letter instantly.
                </p>

                <Link to="/form" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2.5rem' }}>
                    Start Complaint
                </Link>
            </div>

            <div style={{ marginTop: '3rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <p>Built for Panchayats, NGOs, and RTI Drafting.</p>
            </div>
        </div>
    );
};

export default HomePage;
