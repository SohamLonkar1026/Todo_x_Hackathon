import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../apiConfig';
import { useAuth } from '../context/AuthContext';
import { Receipt, CheckCircle, Clock, ShieldCheck, TrendingUp, Users } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            const token = localStorage.getItem('token');
            try {
                console.log('Fetching dashboard stats...');
                const res = await axios.get(`${API_BASE_URL}/expenses/stats`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                console.log('Stats Response:', res.data);
                if (res.data.success && res.data.stats && res.data.stats.length > 0) {
                    setStats(res.data.stats);
                } else {
                    console.warn('API returned success:false or empty stats, using defaults.');
                    setStats(getDefaultStats(user?.role));
                }
            } catch (err) {
                console.error('Failed to fetch stats:', err);
                setStats(getDefaultStats(user?.role));
            } finally {
                setLoading(false);
            }
        };

        if (user) fetchStats();
    }, [user]);

    const getDefaultStats = (role) => {
        return [
            { label: role === 'admin' ? 'Active Employees' : role === 'manager' ? 'Pending Approvals' : 'My Pending Claims', value: '0' },
            { label: role === 'admin' ? 'Total Processed' : role === 'manager' ? 'Team Expenses' : 'Total Reimbursed', value: '$0' },
            { label: role === 'admin' ? 'Company Policies' : role === 'manager' ? 'Approved this Month' : 'Drafts', value: '...' }
        ];
    };

    const getIcon = (label) => {
        const lowerLabel = label.toLowerCase();
        if (lowerLabel.includes('pending')) return <Clock size={20}/>;
        if (lowerLabel.includes('approved') || lowerLabel.includes('reimbursed')) return <CheckCircle size={20}/>;
        if (lowerLabel.includes('expense') || lowerLabel.includes('draft') || lowerLabel.includes('receipt')) return <Receipt size={18}/>;
        if (lowerLabel.includes('employee') || lowerLabel.includes('team')) return <Users size={20}/>;
        if (lowerLabel.includes('policy')) return <ShieldCheck size={20}/>;
        return <TrendingUp size={20}/>;
    };

    const getColor = (label) => {
        const lowerLabel = label.toLowerCase();
        if (lowerLabel.includes('pending')) return { color: '#f59e0b', bg: '#fffbeb' };
        if (lowerLabel.includes('approved') || lowerLabel.includes('reimbursed') || lowerLabel.includes('active')) return { color: '#10b981', bg: '#ecfdf5' };
        if (lowerLabel.includes('draft') || lowerLabel.includes('policy')) return { color: '#64748b', bg: '#f8fafc' };
        return { color: '#3b82f6', bg: '#eff6ff' };
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.025em' }}>
                    Welcome back, {user?.name?.split(' ')[0] || 'User'}!
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '15px', marginTop: '4px' }}>
                    Here's what's happening with your expenses today.
                </p>
            </div>

            {/* Hero Image Section */}
            <div className="card" style={{ padding: '0', overflow: 'hidden', marginBottom: '32px', border: 'none', background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 100%)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#1e3a8a', marginBottom: '12px' }}>Enterprise Expense Management</h2>
                        <p style={{ color: '#3b82f6', fontSize: '16px', lineHeight: '1.5', marginBottom: '24px' }}>
                            {user?.role === 'employee' 
                                ? "Submit your reimbursements easily with our automated OCR receipt scanning."
                                : user?.role === 'manager'
                                ? "Review and approve your team's expense claims with just a single click."
                                : "Manage company-wide approval workflows and monitor global organizational spending."
                            }
                        </p>
                        <div>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: '#dbeafe', color: '#1e40af', borderRadius: '20px', fontSize: '12px', fontWeight: '700' }}>
                                <ShieldCheck size={14}/> Secured by ExpensePro
                            </span>
                        </div>
                    </div>
                    <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                        <img 
                            src="/dashboard_hero.png" 
                            alt="Finance Dashboard Illustration" 
                            style={{ width: '100%', maxWidth: '400px', objectFit: 'cover', transform: 'scale(1.1) translateX(-20px)' }}
                            onError={(e) => e.target.style.display = 'none'}
                        />
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: 'var(--text-main)' }}>Overview</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                {loading ? (
                    [1, 2, 3].map(i => (
                        <div key={i} className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', animate: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#f1f5f9' }}></div>
                            <div style={{ flex: 1 }}>
                                <div style={{ height: '12px', width: '60%', background: '#f1f5f9', borderRadius: '4px', marginBottom: '8px' }}></div>
                                <div style={{ height: '24px', width: '40%', background: '#f1f5f9', borderRadius: '4px' }}></div>
                            </div>
                        </div>
                    ))
                ) : (
                    stats.map((stat, idx) => {
                        const { color, bg } = getColor(stat.label);
                        return (
                            <div key={idx} className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: bg, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {getIcon(stat.label)}
                                </div>
                                <div>
                                    <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '4px' }}>{stat.label}</p>
                                    <h3 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)' }}>{stat.value}</h3>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default Dashboard;
