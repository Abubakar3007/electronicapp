import React, { useState, useEffect, FormEvent } from 'react';
import { Product } from '../types';
import { useAppContext } from '../context/AppContext';

interface ProductFormProps {
    product?: Product | null;
    onSave: (product: Product | Omit<Product, 'id'>) => void;
    onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSave, onCancel }) => {
    const { currentUser } = useAppContext();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        stock: '',
        image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?q=80&w=600', // Default image
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name,
                description: product.description,
                price: String(product.price),
                category: product.category,
                stock: String(product.stock),
                image: product.image,
            });
        }
    }, [product]);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!currentUser) return;

        const productData = {
            ...formData,
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock, 10),
            sellerId: currentUser.id,
        };

        if (product && 'id' in product) {
            onSave({ ...product, ...productData });
        } else {
            onSave(productData);
        }
    };

    const categories = ['TV', 'Cooler', 'Washing Machine', 'Fridge', 'Speakers', 'AC', 'Other'];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-surface p-8 rounded-lg shadow-xl w-full max-w-2xl max-h-screen overflow-y-auto">
                <h2 className="text-2xl font-bold mb-6 text-text-main">
                    {product ? 'Edit Product' : 'Add New Product'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-text-muted">Product Name</label>
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent" />
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-text-muted">Description</label>
                        <textarea name="description" id="description" value={formData.description} onChange={handleChange} rows={4} required className="mt-1 block w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent"></textarea>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-text-muted">Price (₹)</label>
                            <input type="number" name="price" id="price" value={formData.price} onChange={handleChange} required className="mt-1 block w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent" />
                        </div>
                        <div>
                            <label htmlFor="stock" className="block text-sm font-medium text-text-muted">Stock</label>
                            <input type="number" name="stock" id="stock" value={formData.stock} onChange={handleChange} required className="mt-1 block w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-text-muted">Category</label>
                        <select name="category" id="category" value={formData.category} onChange={handleChange} required className="mt-1 block w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent">
                            <option value="">Select a category</option>
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-text-main bg-slate-100 border border-border rounded-md hover:bg-slate-200">
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-md hover:opacity-90 transition-opacity">
                            Save Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;