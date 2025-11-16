import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

// Icon Components
const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-slate-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const PlusIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
);

const MinusIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
    </svg>
);


const ProductDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { products, addToCart, getSellerById } = useAppContext();
    const [quantity, setQuantity] = useState(1);
    const [showNotification, setShowNotification] = useState(false);

    const product = products.find(p => p.id === parseInt(id || ''));
    const seller = product ? getSellerById(product.sellerId) : undefined;

    const relatedProducts = useMemo(() => {
        if (!product) return [];
        return products
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 4);
    }, [product, products]);

    if (!product) {
        return <div className="text-center py-10">Product not found. <Link to="/" className="text-primary hover:underline">Go back to Home</Link></div>;
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 3000);
    };
    
    const handleQuantityChange = (amount: number) => {
        const newQuantity = quantity + amount;
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            setQuantity(newQuantity);
        }
    };
    
    // Static reviews for demonstration
    const reviews = [
        { name: 'Arun V.', rating: 5, comment: 'Excellent product! The quality is top-notch and it was delivered very quickly. Highly recommend this.' },
        { name: 'Priya S.', rating: 4, comment: 'Very good value for money. It does everything as advertised. Minor issue with the packaging, but the product itself is great.' },
    ];

    return (
        <div className="space-y-12">
             {/* Notification Toast */}
            {showNotification && (
                <div className="fixed top-24 right-5 bg-success text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
                    Product added to cart!
                </div>
            )}

            {/* Breadcrumbs */}
             <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
                <ol className="list-none p-0 inline-flex">
                    <li className="flex items-center">
                        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                        <svg className="fill-current w-3 h-3 mx-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
                    </li>
                    <li className="flex items-center">
                        <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
                        <svg className="fill-current w-3 h-3 mx-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
                    </li>
                    <li>
                        <span className="text-text-main font-medium">{product.name}</span>
                    </li>
                </ol>
            </nav>

            <div className="bg-surface rounded-lg shadow-xl p-6 md:p-8 border border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    <div className="flex items-center justify-center">
                        <img src={product.image} alt={product.name} className="w-full h-auto max-h-96 rounded-lg object-contain" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <h1 className="text-3xl md:text-4xl font-bold text-text-main mb-2">{product.name}</h1>
                        <p className="text-text-muted mb-4">Category: <span className="text-primary font-medium">{product.category}</span></p>
                        {seller && <p className="text-sm text-text-muted mb-4">Sold by: <span className="font-semibold text-text-main">{seller.storeName}</span></p>}
                        
                        <p className="text-4xl font-bold text-primary mb-6">₹{product.price.toLocaleString('en-IN')}</p>
                        
                        <div className="mb-6">
                            {product.stock > 10 ? 
                                <span className="text-success font-semibold px-3 py-1 bg-green-100 rounded-full text-sm">In Stock</span> :
                            product.stock > 0 ?
                                <span className="text-yellow-600 font-semibold px-3 py-1 bg-yellow-100 rounded-full text-sm">Limited Stock ({product.stock} left)</span> :
                                <span className="text-danger font-semibold px-3 py-1 bg-red-100 rounded-full text-sm">Out of Stock</span>
                            }
                        </div>

                        {product.stock > 0 && (
                            <div className="flex items-center space-x-4 mb-6">
                                <label className="font-semibold">Quantity:</label>
                                <div className="flex items-center border border-border rounded-md">
                                    <button onClick={() => handleQuantityChange(-1)} className="p-3 hover:bg-slate-100 rounded-l-md" aria-label="Decrease quantity">
                                        <MinusIcon />
                                    </button>
                                    <span className="px-4 text-lg font-medium">{quantity}</span>
                                    <button onClick={() => handleQuantityChange(1)} className="p-3 hover:bg-slate-100 rounded-r-md" aria-label="Increase quantity">
                                        <PlusIcon />
                                    </button>
                                </div>
                            </div>
                        )}

                        {product.stock > 0 && (
                             <button onClick={handleAddToCart} className="w-full px-6 py-3 text-lg font-medium text-white bg-accent rounded-md hover:opacity-90 transition-opacity disabled:bg-gray-400 disabled:cursor-not-allowed" disabled={quantity > product.stock}>
                                Add to Cart
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-surface rounded-lg shadow-xl p-6 md:p-8 border border-border">
                <h2 className="text-2xl font-bold mb-4 text-text-main border-b border-border pb-2">Description</h2>
                <p className="text-text-main leading-relaxed">{product.description}</p>
            </div>

            <div className="bg-surface rounded-lg shadow-xl p-6 md:p-8 border border-border">
                <h2 className="text-2xl font-bold mb-4 text-text-main border-b border-border pb-2">Customer Reviews</h2>
                <div className="space-y-6">
                    {reviews.map((review, index) => (
                        <div key={index} className="border-b border-border last:border-b-0 pb-4">
                            <div className="flex items-center mb-2">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < review.rating} />)}
                                </div>
                                <p className="ml-4 font-bold text-text-main">{review.name}</p>
                            </div>
                            <p className="text-text-muted">{review.comment}</p>
                        </div>
                    ))}
                    {reviews.length === 0 && <p className="text-text-muted">No reviews yet for this product.</p>}
                </div>
            </div>

            {relatedProducts.length > 0 && (
                <section>
                    <h2 className="text-3xl font-bold mb-8 text-text-main">You Might Also Like</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProductDetailPage;
