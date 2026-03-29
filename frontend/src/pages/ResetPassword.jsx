import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ShieldCheck, ArrowLeft, KeyRound } from 'lucide-react';

const ResetPassword = () => {
    const [formData, setFormData] = useState({ email: '', token: '', newPassword: '' });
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
            const res = await axios.post('http://localhost:5000/api/auth/reset-password', formData);
            if (res.data.success) {
                setMessage(res.data.message);
                setTimeout(() => navigate('/login'), 2000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '24px', background: '#f8fafc' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{ width: '48px', height: '48px', background: '#eff6ff', color: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                        <ShieldCheck size={28}/>
                    </div>
                    <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Reset Password</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '8px' }}>Enter the 6-digit code we generated for you.</p>
                </div>

                {message && <div style={{ color: 'var(--success)', background: '#ecfdf5', padding: '16px', borderRadius: '8px', marginBottom: '24px', fontSize: '14px', textAlign: 'center' }}>{message}</div>}
                {error && <div style={{ color: 'var(--danger)', background: '#fef2f2', padding: '12px', borderRadius: '8px', marginBottom: '24px', fontSize: '13px', textAlign: 'center' }}>{error}</div>}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Email Address</label>
                        <input type="email" placeholder="name@company.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                    </div>
                    <div>
                        <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>6-Digit Reset Code</label>
                        <input type="text" placeholder="123456" maxLength="6" value={formData.token} onChange={(e) => setFormData({ ...formData, token: e.target.value })} required />
                    </div>
                    <div>
                        <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>New Password</label>
                        <input type="password" placeholder="••••••••" value={formData.newPassword} onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })} required />
                    </div>
                    <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '12px', justifyContent: 'center' }}>
                        {loading ? 'Resetting...' : 'Change Password'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px' }}>
                    <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>Cancel and Back to Login</Link>
                </p>
            </div>
        </div>
    );
};

export default ResetPassword;
