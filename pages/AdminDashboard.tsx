import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Role } from '../types';

const AdminDashboard: React.FC = () => {
    const { users, products, deleteProduct, getSellerById } = useAppContext();

    const handleDeleteProduct = (productId: number) => {
        if(window.confirm('Are you sure you want to permanently delete this product? This action cannot be undone.')) {
            deleteProduct(productId);
        }
    }
    
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-text-main">Admin Dashboard</h1>

            {/* All Products Section */}
            <div className="bg-surface rounded-lg shadow p-6 mb-8 border border-border">
                <h2 className="text-xl font-semibold mb-4 text-text-main">All Products ({products.length})</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-border">
                        <thead className="bg-background">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Product Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Seller</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Price</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Stock</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-text-muted uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-surface divide-y divide-border">
                            {products.map(product => {
                                const seller = getSellerById(product.sellerId);
                                return (
                                    <tr key={product.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-main">{product.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted">{seller?.storeName || 'N/A'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted">₹{product.price.toLocaleString('en-IN')}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted">{product.stock}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={() => handleDeleteProduct(product.id)} className="text-danger hover:underline">Delete</button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* All Users Section */}
            <div className="bg-surface rounded-lg shadow p-6 border border-border">
                <h2 className="text-xl font-semibold mb-4 text-text-main">All Users ({users.length})</h2>
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-border">
                         <thead className="bg-background">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">User Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Role</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Store Name</th>
                            </tr>
                        </thead>
                         <tbody className="bg-surface divide-y divide-border">
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-main">{user.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted">{user.role}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted">{user.storeName || 'N/A'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;