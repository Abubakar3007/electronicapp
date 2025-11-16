
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Role } from '../types';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, users } = useAppContext();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (user && password === 'password123') {
            login(user.id);
            if (user.role === Role.SELLER) {
                navigate('/seller-dashboard');
            } else if (user.role === Role.ADMIN) {
                navigate('/admin-dashboard');
            } else {
                navigate('/');
            }
        } else {
            setError('Invalid email or password.');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className="w-full max-w-md">
                <div className="bg-surface rounded-lg shadow-xl p-8 border border-border">
                    <h2 className="text-3xl font-bold text-center mb-1 text-text-main">Login</h2>
                    <p className="text-center text-text-muted mb-6">Welcome back to ElectroMart</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-text-muted">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="mt-1 block w-full px-3 py-2 bg-background border border-border rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-accent focus:border-accent"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password"className="block text-sm font-medium text-text-muted">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-1 block w-full px-3 py-2 bg-background border border-border rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-accent focus:border-accent"
                                placeholder="••••••••"
                            />
                        </div>

                        {error && (
                            <div className="bg-red-100 border-l-4 border-danger text-danger p-4 rounded-r-lg" role="alert">
                                <p>{error}</p>
                            </div>
                        )}

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-accent focus:ring-accent border-border rounded" />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-text-muted">Remember me</label>
                            </div>
                            <div className="text-sm">
                                <a href="#" className="font-medium text-primary hover:text-accent">Forgot your password?</a>
                            </div>
                        </div>

                        <div>
                            <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-accent hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
                                Log in
                            </button>
                        </div>
                    </form>
                    <p className="mt-6 text-center text-sm text-text-muted">
                        Don't have an account?{' '}
                        <Link to="/signup" className="font-medium text-primary hover:text-accent">
                            Sign up
                        </Link>
                    </p>
                </div>

                <div className="mt-6 bg-sky-50 border-l-4 border-primary text-sky-800 p-4 rounded-lg shadow">
                    <h4 className="font-bold">Demo Accounts</h4>
                    <p className="text-sm">Use password: <code className="bg-sky-200 px-1 py-0.5 rounded">password123</code> for all accounts.</p>
                    <ul className="list-disc list-inside text-sm mt-2 space-y-1">
                        <li><strong className="font-semibold">Customer:</strong> customer@electromart.com</li>
                        <li><strong className="font-semibold">Seller:</strong> seller@electromart.com</li>
                        <li><strong className="font-semibold">Admin:</strong> admin@electromart.com</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;