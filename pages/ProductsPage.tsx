import React, { useState, useMemo, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const ProductsPage: React.FC = () => {
    const { products } = useAppContext();

    const { categories, priceRangeMax } = useMemo(() => {
        if (products.length === 0) {
            return { categories: [], priceRangeMax: 50000 };
        }
        const cats = [...new Set(products.map(p => p.category))];
        const max = Math.ceil(Math.max(...products.map(p => p.price), 0) / 1000) * 1000;
        return { categories: cats, priceRangeMax: max };
    }, [products]);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [price, setPrice] = useState(priceRangeMax);
    const [sortBy, setSortBy] = useState('default');
    const [isFiltersVisible, setIsFiltersVisible] = useState(false);

    useEffect(() => {
        setPrice(priceRangeMax);
    }, [priceRangeMax]);

    const handleCategoryChange = (category: string) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = [...products]
            .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(p => selectedCategories.length === 0 || selectedCategories.includes(p.category))
            .filter(p => p.price <= price);

        switch (sortBy) {
            case 'price-asc':
                return filtered.sort((a, b) => a.price - b.price);
            case 'price-desc':
                return filtered.sort((a, b) => b.price - a.price);
            case 'newest':
                return filtered.sort((a, b) => b.id - a.id);
            default:
                return filtered;
        }
    }, [products, searchTerm, selectedCategories, price, sortBy]);
    
    const clearFilters = () => {
        setSearchTerm('');
        setSelectedCategories([]);
        setPrice(priceRangeMax);
        setSortBy('default');
    };

    const filtersSidebar = (
        <div className="bg-surface p-4 rounded-lg shadow-md border border-border space-y-6">
            <div>
                <h3 className="font-semibold mb-2 text-text-main">Search</h3>
                <input
                    type="text"
                    placeholder="Product name..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full p-2 border border-border rounded-md bg-background focus:ring-accent focus:border-accent"
                />
            </div>
            <div>
                <h3 className="font-semibold mb-2 text-text-main">Category</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                    {categories.map(category => (
                        <label key={category} className="flex items-center space-x-2 cursor-pointer p-1 rounded hover:bg-background">
                            <input
                                type="checkbox"
                                checked={selectedCategories.includes(category)}
                                onChange={() => handleCategoryChange(category)}
                                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                            />
                            <span className="text-text-muted">{category}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div>
                <label htmlFor="price-range" className="font-semibold mb-2 text-text-main">Price</label>
                <input
                    id="price-range"
                    type="range"
                    min="0"
                    max={priceRangeMax}
                    value={price}
                    step={1000}
                    onChange={e => setPrice(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-sm text-text-muted mt-1">
                    <span>₹0</span>
                    <span>₹{price.toLocaleString('en-IN')}</span>
                </div>
            </div>
            <div>
                 <button onClick={clearFilters} className="w-full px-4 py-2 text-sm font-medium text-text-main bg-slate-100 border border-border rounded-md hover:bg-slate-200 transition-colors">
                    Clear Filters
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Mobile Filter Button */}
            <div className="lg:hidden">
                <button
                    onClick={() => setIsFiltersVisible(!isFiltersVisible)}
                    className="w-full flex items-center justify-center p-3 bg-primary text-white rounded-md shadow-md mb-4"
                    aria-controls="filters-sidebar"
                    aria-expanded={isFiltersVisible}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" /></svg>
                    {isFiltersVisible ? 'Hide' : 'Show'} Filters
                </button>
                {isFiltersVisible && (
                    <aside id="filters-sidebar" className="w-full lg:w-1/4 xl:w-1/5 mb-8">
                        {filtersSidebar}
                    </aside>
                )}
            </div>
            
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-full lg:w-1/4 xl:w-1/5">
                <div className="sticky top-24">
                    {filtersSidebar}
                </div>
            </aside>

            <main className="w-full">
                <div className="bg-surface p-4 rounded-lg shadow-md mb-6 flex flex-col sm:flex-row justify-between items-center gap-4 border border-border">
                    <p className="font-semibold text-text-main">{filteredAndSortedProducts.length} Products Found</p>
                    <div className="flex items-center gap-2">
                        <label htmlFor="sort" className="text-sm font-medium text-text-muted">Sort by:</label>
                        <select
                            id="sort"
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}
                            className="p-2 border border-border rounded-md bg-background focus:ring-accent focus:border-accent"
                        >
                            <option value="default">Default</option>
                            <option value="newest">Newest</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {filteredAndSortedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredAndSortedProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-surface rounded-lg shadow-md border border-border">
                        <h3 className="text-2xl font-semibold text-text-main">No Products Found</h3>
                        <p className="text-text-muted mt-2">Try adjusting your filters or clearing them to see all products.</p>
                        <button onClick={clearFilters} className="mt-4 px-6 py-2 text-white bg-primary rounded-md hover:opacity-90">
                            Clear All Filters
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default ProductsPage;
