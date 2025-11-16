import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useAppContext } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useAppContext();
  
  const handleAddToCart = () => {
    addToCart(product);
    // You could add a notification here
  };
  
  return (
    <div className="bg-surface rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 flex flex-col border border-border">
      <Link to={`/product/${product.id}`}>
        <img
          className="w-full h-48 object-cover"
          src={product.image}
          alt={product.name}
        />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-text-main mb-2 truncate">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="text-sm text-text-muted mb-4">{product.category}</p>
        <div className="mt-auto flex items-center justify-between">
          <p className="text-xl font-bold text-primary">₹{product.price.toLocaleString('en-IN')}</p>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-md hover:opacity-90 transition-opacity disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;