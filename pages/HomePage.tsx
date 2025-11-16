import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { Link } from 'react-router-dom';

// SVG Icon Components for Categories
const TvIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const CoolerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 8h.01" /></svg>;
const WashingMachineIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6a9 9 0 100 12 9 9 0 000-12z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const FridgeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v18h14V3H5zm5 2h4v4h-4V5zm0 6h4v4h-4v-4zM7 5h1v1H7V5zm0 2h1v1H7V7zm0 2h1v1H7V9zm0 2h1v1H7v-1z" /></svg>;
const SpeakerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.636 18.364a9 9 0 010-12.728m2.828 9.9a5 5 0 010-7.072M12 6v12m0 0v-4m0 4H9m3 0h3" /></svg>;
const AcIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v2m14 0v2m-6-4h.01M12 9h.01M15 9h.01" /></svg>;
const OtherIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>;

const categoryIcons: { [key: string]: React.ReactNode } = {
  'TV': <TvIcon />,
  'Cooler': <CoolerIcon />,
  'Washing Machine': <WashingMachineIcon />,
  'Fridge': <FridgeIcon />,
  'Speakers': <SpeakerIcon />,
  'AC': <AcIcon />,
  'Other': <OtherIcon />,
};

const testimonials = [
  {
    quote: "ElectroMart has the best collection of electronics. The delivery was super fast, and the product quality is excellent. Highly recommended!",
    name: 'Sameer P.',
    title: 'Satisfied Customer'
  },
  {
    quote: "I bought a washing machine from them, and the entire process was seamless. Great customer service and a very user-friendly website.",
    name: 'Anjali D.',
    title: 'Happy Buyer'
  },
  {
    quote: "The prices are very competitive, and I found exactly what I was looking for. Will definitely shop here again for my electronic needs.",
    name: 'Rohan K.',
    title: 'Regular Shopper'
  },
]

interface DealProductCardProps {
    product: Product;
    dealPrice: number;
}

const DealProductCard: React.FC<DealProductCardProps> = ({ product, dealPrice }) => {
    const { addToCart } = useAppContext();
    const discount = Math.round(((product.price - dealPrice) / product.price) * 100);

    return (
        <div className="bg-surface rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 flex flex-col relative border border-border">
            <div className="absolute top-2 right-2 bg-danger text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                {discount}% OFF
            </div>
            <Link to={`/product/${product.id}`}>
                <img className="w-full h-48 object-cover" src={product.image} alt={product.name} />
            </Link>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-text-main mb-2 truncate">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                     <p className="text-xl font-bold text-primary">₹{dealPrice.toLocaleString('en-IN')}</p>
                     <p className="text-sm text-text-muted line-through">₹{product.price.toLocaleString('en-IN')}</p>
                </div>
                <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className="mt-auto w-full px-4 py-2 text-sm font-medium text-white bg-accent rounded-md hover:opacity-90 disabled:bg-gray-400"
                >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>
        </div>
    );
};


const HomePage: React.FC = () => {
    const { products } = useAppContext();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = useMemo(() => ['all', ...Array.from(new Set(products.map(p => p.category)))], [products]);
    
    const newArrivals = useMemo(() => {
        return [...products].sort((a, b) => b.id - a.id).slice(0, 4);
    }, [products]);

    const dealProducts = useMemo(() => {
        const dealProductIds = [1, 5]; // Example product IDs for deals
        return products.filter(p => dealProductIds.includes(p.id));
    }, [products]);
    const dealPrices: {[key: number]: number} = {
        1: 39999,
        5: 9999,
    };

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [products, searchTerm, selectedCategory]);
    
    const productsToShow = useMemo(() => filteredProducts.slice(0, 8), [filteredProducts]);

    const handleCategoryClick = (category: string) => {
        setSelectedCategory(category);
        const productsSection = document.getElementById('products-section');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="space-y-16 sm:space-y-24">
            {/* Hero Section */}
            <section 
                className="relative bg-cover bg-center rounded-lg text-white py-24 px-6 text-center shadow-lg -mt-8 -mx-4 sm:-mx-6 lg:-mx-8"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550009158-94ae76552442?q=80&w=1600')" }}
            >
                <div className="absolute inset-0 bg-primary opacity-70 rounded-lg"></div>
                <div className="relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to ElectroMart</h1>
                    <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">Your Ultimate Destination for Premium Electronics</p>
                    <a href="#products-section" className="bg-accent text-white font-bold py-3 px-8 rounded-full text-lg hover:opacity-90 transition duration-300">
                        Shop Now
                    </a>
                </div>
            </section>

            {/* Categories Section */}
            <section>
                <h2 className="text-3xl font-bold text-center mb-8 text-text-main">Shop by Category</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                    {categories.filter(c => c !== 'all').map(category => (
                        <div key={category} onClick={() => handleCategoryClick(category)} className="bg-surface rounded-lg p-4 text-center shadow cursor-pointer hover:shadow-xl hover:scale-105 transition-transform duration-300 border border-border">
                           {categoryIcons[category] || <OtherIcon />}
                            <h3 className="mt-2 font-semibold text-text-main capitalize">{category}</h3>
                        </div>
                    ))}
                </div>
            </section>
            
            {/* New Arrivals Section */}
            <section>
                 <h2 className="text-3xl font-bold text-center mb-8 text-text-main">New Arrivals</h2>
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {newArrivals.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                 </div>
            </section>

            {/* Deals of the Day Section */}
            <section className="bg-slate-100 py-16 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-10 text-text-main">Deals of the Day</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {dealProducts.map(product => (
                            <DealProductCard key={product.id} product={product} dealPrice={dealPrices[product.id]} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Products Section */}
            <section id="products-section">
                <div className="bg-surface rounded-lg shadow p-6 mb-8 border border-border">
                    <h2 className="text-3xl font-bold text-text-main mb-4">Our Products</h2>
                    <div className="flex flex-col md:flex-row gap-4">
                        <input
                            type="text"
                            placeholder="Search for products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-grow p-2 border border-border rounded-md bg-surface"
                        />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="p-2 border border-border rounded-md bg-surface"
                        >
                            {categories.map(category => (
                                <option key={category} value={category} className="capitalize">{category}</option>
                            ))}
                        </select>
                    </div>
                </div>
                {productsToShow.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {productsToShow.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                        {filteredProducts.length > productsToShow.length && (
                            <div className="text-center mt-12">
                                <Link to="/products" className="inline-block bg-accent text-white font-bold py-3 px-8 rounded-full text-lg hover:opacity-90 transition duration-300">
                                    View All Products
                                </Link>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-text-muted text-xl">No products found. Try adjusting your filters.</p>
                    </div>
                )}
            </section>

             {/* Why Choose Us Section */}
             <section>
                <h2 className="text-3xl font-bold text-center mb-10 text-text-main">Why Choose ElectroMart?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="bg-surface p-6 rounded-lg shadow border border-border">
                         <h3 className="text-xl font-semibold mb-2 text-primary">Quality Products</h3>
                         <p className="text-text-muted">We source only the best products from trusted brands to ensure top-notch quality and reliability.</p>
                    </div>
                    <div className="bg-surface p-6 rounded-lg shadow border border-border">
                        <h3 className="text-xl font-semibold mb-2 text-primary">Fast Shipping</h3>
                        <p className="text-text-muted">Get your favorite electronics delivered to your doorstep quickly and safely with our efficient delivery network.</p>
                    </div>
                    <div className="bg-surface p-6 rounded-lg shadow border border-border">
                         <h3 className="text-xl font-semibold mb-2 text-primary">24/7 Support</h3>
                         <p className="text-text-muted">Our dedicated support team is here to help you around the clock with any questions or concerns.</p>
                    </div>
                </div>
            </section>
            
            {/* Testimonials Section */}
            <section className="py-16 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-10 text-text-main">What Our Customers Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="bg-surface p-6 rounded-lg shadow-lg border border-border">
                                <p className="text-text-muted italic mb-4">"{testimonial.quote}"</p>
                                <p className="font-bold text-text-main">{testimonial.name}</p>
                                <p className="text-sm text-text-muted">{testimonial.title}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Subscription */}
            <section>
                <div className="bg-primary rounded-lg shadow-lg text-white text-center py-12 px-6">
                    <h2 className="text-3xl font-bold mb-2">Stay Updated!</h2>
                    <p className="mb-6 text-slate-200">Subscribe to our newsletter for the latest deals and new product alerts.</p>
                    <form className="max-w-md mx-auto flex" onSubmit={e => e.preventDefault()}>
                        <input 
                            type="email" 
                            placeholder="Enter your email" 
                            className="w-full rounded-l-md px-4 py-2 text-text-main focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                        <button type="submit" className="bg-accent hover:opacity-90 text-white font-bold py-2 px-6 rounded-r-md">
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>

        </div>
    );
};

export default HomePage;
