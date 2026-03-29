import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UserPlus, Users as UsersIcon, Mail, Shield, UserCheck, Eye, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Users = () => {
    const { user: currentUser } = useAuth();
    const [users, setUsers] = useState([]);
    const [managers, setManagers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [viewUser, setViewUser] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'employee', manager_id: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [usersRes, managersRes] = await Promise.all([
                axios.get('http://localhost:5000/api/users'),
                axios.get('http://localhost:5000/api/users/managers')
            ]);
            setUsers(usersRes.data.users);
            setManagers(managersRes.data.managers);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/users', formData);
            setShowModal(false);
            setFormData({ name: '', email: '', password: '', role: 'employee', manager_id: '' });
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to create user');
        }
    };

    const handleDelete = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/users/${userId}`);
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete user');
        }
    };

    const isAdmin = currentUser?.role === 'admin';

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)' }}>Team Management</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Create and manage employees, managers, and their relationships.</p>
                </div>
                {isAdmin && (
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                        <UserPlus size={18}/> Add Team Member
                    </button>
                )}
            </div>

            <div className="table-container card">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Reports To</th>
                            {isAdmin && <th style={{ textAlign: 'right' }}>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#f8fafc', color: 'var(--primary)', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '12px' }}>
                                            {u.name[0].toUpperCase()}
                                        </div>
                                        <span style={{ fontWeight: '600' }}>{u.name}</span>
                                    </div>
                                </td>
                                <td>{u.email}</td>
                                <td>
                                    <span className={`badge ${u.role === 'admin' ? 'badge-approved' : u.role === 'manager' ? 'badge-pending' : 'badge-rejected'}`} style={{ textTransform: 'capitalize' }}>
                                        {u.role}
                                    </span>
                                </td>
                                <td>{u.manager_id ? users.find(m => m.id === u.manager_id)?.name : '-'}</td>
                                {isAdmin && (
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                            <button onClick={() => setViewUser(u)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: '4px' }} title="View Details">
                                                <Eye size={18} />
                                            </button>
                                            {u.id !== currentUser?.id && (
                                                <button onClick={() => handleDelete(u.id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '4px' }} title="Delete User">
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Existing Create Modal code... */}
            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
                    <div className="card" style={{ width: '100%', maxWidth: '450px', padding: '32px', background: 'white', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
                        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Add Team Member</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>Fill in the details to create a new company account.</p>
                        
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Full Name</label>
                                <input placeholder="John Doe" onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div>
                                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Email Address</label>
                                <input type="email" placeholder="john@company.com" onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                            </div>
                            <div>
                                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Default Password</label>
                                <input type="password" placeholder="••••••••" onChange={e => setFormData({ ...formData, password: e.target.value })} required />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div>
                                    <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Role</label>
                                    <select value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                                        <option value="employee">Employee</option>
                                        <option value="manager">Manager</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Reports To</label>
                                    <select value={formData.manager_id} onChange={e => setFormData({ ...formData, manager_id: e.target.value })}>
                                        <option value="">No Manager</option>
                                        {managers.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)} style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>Create User</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* New View Modal */}
            {viewUser && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
                    <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '32px', background: 'white' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#eff6ff', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '24px' }}>
                                {viewUser.name[0].toUpperCase()}
                            </div>
                            <div>
                                <h2 style={{ fontSize: '20px', fontWeight: '800' }}>{viewUser.name}</h2>
                                <p style={{ color: 'var(--text-muted)', fontSize: '14px', textTransform: 'capitalize' }}>{viewUser.role}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Email Address</p>
                                <p style={{ fontWeight: '600' }}>{viewUser.email}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Reports To</p>
                                <p style={{ fontWeight: '600' }}>{viewUser.manager_id ? users.find(m => m.id === viewUser.manager_id)?.name : 'None / Admin'}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Subordinates</p>
                                <p style={{ fontWeight: '600' }}>{users.filter(u => u.manager_id === viewUser.id).length} Active Reports</p>
                            </div>
                        </div>

                        <button className="btn btn-primary" onClick={() => setViewUser(null)} style={{ width: '100%', marginTop: '32px' }}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Users;
