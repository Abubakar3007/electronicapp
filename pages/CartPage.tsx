import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const CartPage: React.FC = () => {
    const { cart, removeFromCart, updateCartQuantity, clearCart } = useAppContext();

    const totalPrice = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

    return (
        <div className="bg-surface rounded-lg shadow-lg p-6 md:p-8 border border-border">
            <h1 className="text-3xl font-bold mb-6 text-text-main">Your Shopping Cart</h1>
            {cart.length === 0 ? (
                <div className="text-center py-10">
                    <p className="text-text-muted text-xl mb-4">Your cart is empty.</p>
                    <Link to="/" className="px-6 py-2 text-white bg-primary rounded-md hover:opacity-90">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div>
                    <div className="space-y-4">
                        {cart.map(item => (
                            <div key={item.product.id} className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-border">
                                <div className="flex items-center mb-4 sm:mb-0">
                                    <img src={item.product.image} alt={item.product.name} className="w-20 h-20 object-cover rounded-md mr-4" />
                                    <div>
                                        <h2 className="font-semibold text-lg text-text-main">{item.product.name}</h2>
                                        <p className="text-text-muted">₹{item.product.price.toLocaleString('en-IN')}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => updateCartQuantity(item.product.id, parseInt(e.target.value))}
                                        min="1"
                                        max={item.product.stock}
                                        className="w-20 p-2 border border-border rounded-md bg-surface"
                                    />
                                    <button onClick={() => removeFromCart(item.product.id)} className="text-danger hover:underline">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-col md:flex-row justify-between items-center">
                        <div className="text-2xl font-bold text-text-main">
                            Total: ₹{totalPrice.toLocaleString('en-IN')}
                        </div>
                        <div className="flex space-x-4 mt-4 md:mt-0">
                            <button onClick={clearCart} className="px-6 py-2 text-text-main bg-slate-100 border border-border rounded-md hover:bg-slate-200">
                                Clear Cart
                            </button>
                             <button className="px-6 py-2 text-white bg-success rounded-md hover:opacity-90">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;