import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import './Dashboard.css';

/**
 * Dashboard Page (Protected Route Example)
 */
const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (err) {
            console.error('Logout error:', err);
        }
    };

    return (
        <div className="dashboard-page">
            <div className="dashboard-container">
                <Card variant="raised" className="dashboard-card fade-in-up">
                    <div className="dashboard-header">
                        <h1>Welcome! 🎉</h1>
                        <p className="text-muted">You're successfully logged in</p>
                    </div>

                    <Card variant="inset" className="user-info">
                        <div className="user-avatar">
                            {user?.displayName?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                        <div className="user-details">
                            <h3>{user?.displayName || 'User'}</h3>
                            <p className="text-muted">{user?.email}</p>
                            <p className="text-muted" style={{ fontSize: '0.875rem' }}>
                                User ID: {user?.uid?.substring(0, 8)}...
                            </p>
                        </div>
                    </Card>

                    <div className="dashboard-actions">
                        <Button variant="primary" fullWidth onClick={handleLogout}>
                            Logout
                        </Button>
                    </div>

                    <div className="dashboard-footer">
                        <p className="text-muted" style={{ fontSize: '0.875rem', textAlign: 'center' }}>
                            This is a protected route. Only authenticated users can see this page.
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
