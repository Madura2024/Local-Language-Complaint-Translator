import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { jsPDF } from "jspdf";

const OutputPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const result = location.state?.result;
    const formal = result?.formal_complaint;

    if (!result) {
        return (
            <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
                <h2>No data found</h2>
                <button className="btn btn-primary" onClick={() => navigate('/')}>Go Home</button>
            </div>
        );
    }

    const handleCopy = () => {
        const text = `Subject: ${formal.subject}\n\nTo: ${formal.authority}\n\n${formal.body}\n\n${formal.closing}`;
        navigator.clipboard.writeText(text);
        alert('Formal complaint copied to clipboard!');
    };

    const handleDownloadPDF = () => {
        const doc = new jsPDF();

        // Title
        doc.setFont("times", "bold");
        doc.setFontSize(16);
        doc.text("FORMAL COMPLAINT LETTER", 105, 20, null, null, "center");

        // From
        doc.setFontSize(12);
        doc.setFont("times", "normal");

        // To Address
        doc.text(`To,\n${formal.authority}`, 20, 40);

        // Subject
        doc.setFont("times", "bold");
        doc.text(`Subject: ${formal.subject}`, 20, 60);

        // Body
        doc.setFont("times", "normal");
        const splitBody = doc.splitTextToSize(formal.body, 170);
        doc.text(splitBody, 20, 75);

        // Closing - calculate Y based on body length
        let finalY = 75 + (splitBody.length * 7);
        doc.text(formal.closing, 20, finalY + 20);

        doc.save("formal_complaint.pdf");
    };

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Generated Complaint</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-secondary" onClick={() => navigate('/form')}>New Complaint</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>

                {/* Top Row: Original and Translated */}
                <div className="grid-2">
                    <div className="card">
                        <div className="section-title">Original Input</div>
                        <p style={{ whiteSpace: 'pre-wrap' }}>{result.original}</p>
                    </div>
                    <div className="card">
                        <div className="section-title">English Translation</div>
                        <p style={{ whiteSpace: 'pre-wrap' }}>{result.translated}</p>
                    </div>
                </div>

                {/* Bottom Row: Formal Letter */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <div className="section-title" style={{ margin: 0, color: 'var(--primary)' }}>Government-Ready Format</div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn btn-secondary" onClick={handleCopy} style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                                Copy Text
                            </button>
                            <button className="btn btn-primary" onClick={handleDownloadPDF} style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                                Download PDF
                            </button>
                        </div>
                    </div>

                    <div className="paper-docs">
                        <p><strong>To:</strong> {formal.authority}</p>
                        <br />
                        <p><strong>Subject:</strong> {formal.subject}</p>
                        <br />
                        <p>{formal.body}</p>
                        <br />
                        <p style={{ whiteSpace: 'pre-line' }}>{formal.closing}</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default OutputPage;
