import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Role } from '../types';

const ShoppingCartIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const UserIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);


const Header: React.FC = () => {
    const { currentUser, logout, cart } = useAppContext();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };
    
    const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

    const navLinks = (
        <>
            <Link to="/products" className="text-text-main hover:text-primary px-3 py-2 rounded-md text-sm font-medium">All Products</Link>
            {currentUser?.role === Role.SELLER && (
                <Link to="/seller-dashboard" className="text-text-main hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Dashboard</Link>
            )}
            {currentUser?.role === Role.ADMIN && (
                <Link to="/admin-dashboard" className="text-text-main hover:text-primary px-3 py-2 rounded-md text-sm font-medium">Admin Panel</Link>
            )}
        </>
    );

    return (
        <header className="bg-surface shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl font-bold text-primary">
                            ElectroMart
                        </Link>
                        <nav className="hidden md:flex md:ml-10 md:space-x-8">
                           {navLinks}
                        </nav>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link to="/cart" className="relative text-text-muted hover:text-primary">
                            <ShoppingCartIcon />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-danger text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartItemCount}
                                </span>
                            )}
                        </Link>
                        {currentUser ? (
                            <div className="relative">
                                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="flex items-center text-text-muted">
                                    <UserIcon />
                                    <span className="hidden sm:inline ml-2">{currentUser.name}</span>
                                </button>
                                {isMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-lg py-1 z-50 border border-border">
                                        <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-text-main hover:bg-background">
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-md hover:opacity-90 transition-opacity">
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
