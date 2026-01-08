import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ComplaintForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        category: 'Water',
        language: 'Tamil',
        complaint: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.complaint.trim()) {
            setError('Please enter your complaint description.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://127.0.0.1:5000/translate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Failed to process complaint. Server error.');
            }

            const data = await response.json();
            navigate('/output', { state: { result: data } });
        } catch (err) {
            setError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h2>Submit Your Complaint</h2>
                <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
                    Fill in the details below. You can type the complaint in your local language.
                </p>

                {error && (
                    <div style={{ padding: '1rem', background: '#fee2e2', color: '#dc2626', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="grid-2">
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Location (Village / City)</label>
                            <input
                                type="text"
                                name="location"
                                className="form-control"
                                placeholder="e.g. Madurai"
                                value={formData.location}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="grid-2">
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select
                                name="category"
                                className="form-control"
                                value={formData.category}
                                onChange={handleChange}
                            >
                                <option value="Water">Water Supply</option>
                                <option value="Electricity">Electricity / Power</option>
                                <option value="Roads">Roads & Transport</option>
                                <option value="Sanitation">Sanitation / Garbage</option>
                                <option value="Corruption">Corruption / Bribery</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Input Language</label>
                            <select
                                name="language"
                                className="form-control"
                                value={formData.language}
                                onChange={handleChange}
                            >
                                <option value="Tamil">Tamil</option>
                                <option value="Hindi">Hindi</option>
                                <option value="Telugu">Telugu</option>
                                <option value="Kannada">Kannada</option>
                                <option value="Malayalam">Malayalam</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Complaint Details (in {formData.language})</label>
                        <textarea
                            name="complaint"
                            className="form-control"
                            placeholder={`Type your complaint here in ${formData.language}...`}
                            value={formData.complaint}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? (
                                <>
                                    <div className="loading-spinner"></div> Processing...
                                </>
                            ) : (
                                'Generate Complaint'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ComplaintForm;
