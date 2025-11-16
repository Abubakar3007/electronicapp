import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Product } from '../types';
import ProductForm from '../components/ProductForm';

const SellerDashboard: React.FC = () => {
    const { currentUser, products, addProduct, updateProduct, deleteProduct } = useAppContext();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const sellerProducts = useMemo(() => {
        return products.filter(p => p.sellerId === currentUser?.id);
    }, [products, currentUser]);

    const handleAddClick = () => {
        setEditingProduct(null);
        setIsFormOpen(true);
    };

    const handleEditClick = (product: Product) => {
        setEditingProduct(product);
        setIsFormOpen(true);
    };

    const handleSaveProduct = (productData: Product | Omit<Product, 'id'>) => {
        if ('id' in productData) {
            updateProduct(productData);
        } else {
            addProduct(productData);
        }
        setIsFormOpen(false);
    };
    
    const handleDelete = (productId: number) => {
        if(window.confirm('Are you sure you want to delete this product?')) {
            deleteProduct(productId);
        }
    }

    if (!currentUser) return null;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-text-main">Welcome, {currentUser.name}!</h1>
                <button onClick={handleAddClick} className="px-4 py-2 text-white bg-accent rounded-md hover:opacity-90">
                    Add New Product
                </button>
            </div>

            <div className="bg-surface rounded-lg shadow p-6 border border-border">
                <h2 className="text-xl font-semibold mb-4 text-text-main">Your Products</h2>
                {sellerProducts.length > 0 ? (
                     <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-border">
                            <thead className="bg-background">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Product</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Price</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Stock</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-text-muted uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-surface divide-y divide-border">
                                {sellerProducts.map(product => (
                                    <tr key={product.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-main">{product.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted">₹{product.price.toLocaleString('en-IN')}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-muted">{product.stock}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                                            <button onClick={() => handleEditClick(product)} className="text-primary hover:underline">Edit</button>
                                            <button onClick={() => handleDelete(product.id)} className="text-danger hover:underline">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-text-muted">You haven't added any products yet.</p>
                )}
            </div>

            {isFormOpen && (
                <ProductForm
                    product={editingProduct}
                    onSave={handleSaveProduct}
                    onCancel={() => setIsFormOpen(false)}
                />
            )}
        </div>
    );
};

export default SellerDashboard;