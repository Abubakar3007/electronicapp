
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Role } from '../types';

const SignupPage: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState<Role>(Role.CUSTOMER);
    const [storeName, setStoreName] = useState('');
    const [error, setError] = useState('');
    
    const { signup } = useAppContext();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        
        if (role === Role.SELLER && !storeName.trim()) {
            setError('Store name is required for sellers.');
            return;
        }

        const newUser = signup(name, email, role, role === Role.SELLER ? storeName : undefined);

        if (newUser) {
            if (newUser.role === Role.SELLER) {
                navigate('/seller-dashboard');
            } else {
                navigate('/');
            }
        } else {
            setError('An account with this email already exists.');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className="w-full max-w-md">
                <div className="bg-surface rounded-lg shadow-xl p-8 border border-border">
                    <h2 className="text-3xl font-bold text-center mb-1 text-text-main">Create an Account</h2>
                    <p className="text-center text-text-muted mb-6">Join ElectroMart today!</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-text-muted">Full Name</label>
                            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-background border border-border rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" placeholder="Amit Kumar" />
                        </div>
                        
                        <div>
                            <label htmlFor="email-signup" className="block text-sm font-medium text-text-muted">Email Address</label>
                            <input type="email" id="email-signup" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-background border border-border rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" placeholder="you@example.com" />
                        </div>

                        <div>
                            <label htmlFor="password-signup" className="block text-sm font-medium text-text-muted">Password</label>
                            <input type="password" id="password-signup" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-background border border-border rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" placeholder="••••••••" />
                        </div>
                        
                        <div>
                            <label htmlFor="confirm-password" className="block text-sm font-medium text-text-muted">Confirm Password</label>
                            <input type="password" id="confirm-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-background border border-border rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" placeholder="••••••••" />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-text-muted">I am a:</label>
                            <div className="mt-2 flex space-x-4">
                                <label className="flex items-center">
                                    <input type="radio" name="role" value={Role.CUSTOMER} checked={role === Role.CUSTOMER} onChange={() => setRole(Role.CUSTOMER)} className="h-4 w-4 text-accent focus:ring-accent border-border" />
                                    <span className="ml-2 text-text-main">Customer</span>
                                </label>
                                <label className="flex items-center">
                                    <input type="radio" name="role" value={Role.SELLER} checked={role === Role.SELLER} onChange={() => setRole(Role.SELLER)} className="h-4 w-4 text-accent focus:ring-accent border-border" />
                                    <span className="ml-2 text-text-main">Seller</span>
                                </label>
                            </div>
                        </div>

                        {role === Role.SELLER && (
                            <div>
                                <label htmlFor="storeName" className="block text-sm font-medium text-text-muted">Store Name</label>
                                <input type="text" id="storeName" value={storeName} onChange={(e) => setStoreName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-background border border-border rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" placeholder="My Awesome Store" />
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-100 border-l-4 border-danger text-danger p-4 rounded-r-lg" role="alert">
                                <p>{error}</p>
                            </div>
                        )}

                        <div>
                            <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-accent hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
                                Sign Up
                            </button>
                        </div>
                    </form>
                    <p className="mt-6 text-center text-sm text-text-muted">
                        Already have an account?{' '}
                        <Link to="/login" className="font-medium text-primary hover:text-accent">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
