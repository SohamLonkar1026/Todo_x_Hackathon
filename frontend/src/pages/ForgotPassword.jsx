import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Mail, ArrowLeft, ShieldCheck } from 'lucide-react';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        try {
            const res = await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
            if (res.data.success) {
                setMessage(res.data.message);
                setTimeout(() => navigate('/reset-password'), 3000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to request reset');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '24px', background: '#f8fafc' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
                <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', textDecoration: 'none', fontSize: '14px', marginBottom: '24px' }}>
                    <ArrowLeft size={16}/> Back to Login
                </Link>

                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{ width: '48px', height: '48px', background: '#eff6ff', color: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                        <ShieldCheck size={28}/>
                    </div>
                    <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Forgot Password?</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '8px' }}>No worries, we'll send you a 6-digit reset code.</p>
                </div>

                {message && <div style={{ color: 'var(--success)', background: '#ecfdf5', padding: '16px', borderRadius: '8px', marginBottom: '24px', fontSize: '14px', fontWeight: '600' }}>{message}</div>}
                {error && <div style={{ color: 'var(--danger)', background: '#fef2f2', padding: '12px', borderRadius: '8px', marginBottom: '24px', fontSize: '13px' }}>{error}</div>}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Email Address</label>
                        <input type="email" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '12px', justifyContent: 'center' }}>
                        {loading ? 'Processing...' : 'Send Reset Code'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;
