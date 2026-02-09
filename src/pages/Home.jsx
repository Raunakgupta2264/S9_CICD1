import { useState, useMemo, useEffect, useCallback } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { SkeletonGrid } from '../components/SkeletonLoader';
import QuickViewModal from '../components/QuickViewModal';
import FilterSidebar from '../components/FilterSidebar';
import RecentlyViewed from '../components/RecentlyViewed';
import { FaSearch, FaFilter, FaEye } from 'react-icons/fa';
import '../styles/Home.css';
import '../styles/Animations.css';

const ITEMS_PER_PAGE = 20;

const Home = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // Pagination state
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

    // Advanced filter state
    const [filters, setFilters] = useState({
        priceRange: { min: 0, max: 100000 },
        selectedRating: 0,
        selectedCategories: [],
        sortBy: ''
    });

    // Simulate initial loading for better UX
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    // Extract unique categories from products
    const categories = useMemo(() => {
        const cats = new Set(products.map(p => p.category));
        return ['All', ...Array.from(cats)];
    }, []);

    // Handle filter changes
    const handleFilterChange = useCallback((newFilters) => {
        setFilters(newFilters);
    }, []);

    const filteredProducts = useMemo(() => {
        let filtered = products;

        // Category filter (from tabs)
        if (selectedCategory !== 'All') {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        // Category filter (from sidebar)
        if (filters.selectedCategories.length > 0) {
            filtered = filtered.filter(p => filters.selectedCategories.includes(p.category));
        }

        // Search query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
        }

        // Price range filter
        filtered = filtered.filter(p =>
            p.price >= filters.priceRange.min &&
            p.price <= filters.priceRange.max
        );

        // Rating filter
        if (filters.selectedRating > 0) {
            filtered = filtered.filter(p => p.rating >= filters.selectedRating);
        }

        // Sorting
        if (filters.sortBy) {
            const sorted = [...filtered];
            switch (filters.sortBy) {
                case 'price-low':
                    sorted.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    sorted.sort((a, b) => b.price - a.price);
                    break;
                case 'rating':
                    sorted.sort((a, b) => b.rating - a.rating);
                    break;
                case 'name':
                    sorted.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                default:
                    break;
            }
            return sorted;
        }

        return filtered;
    }, [selectedCategory, searchQuery, filters]);

    // Products to display (paginated)
    const displayedProducts = useMemo(() => {
        return filteredProducts.slice(0, visibleCount);
    }, [filteredProducts, visibleCount]);

    // Reset pagination when filters change
    useEffect(() => {
        setVisibleCount(ITEMS_PER_PAGE);
    }, [selectedCategory, searchQuery, filters]);

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + ITEMS_PER_PAGE);
    };

    const hasMore = visibleCount < filteredProducts.length;

    return (
        <div className="home-container">
            <header className="hero-section animated-gradient">
                <div className="hero-content">
                    <h1>Discover Premium Quality</h1>
                    <p>Curated collection of lifestyle essentials for the modern unique individual.</p>
                </div>
            </header>

            <div className="search-section">
                <div className="search-box">
                    <FaSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search for any item..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        aria-label="Search products"
                    />
                </div>
                <button
                    className="filter-toggle-btn"
                    onClick={() => setShowFilters(!showFilters)}
                    aria-label="Toggle filters"
                >
                    <FaFilter /> Filters
                </button>
            </div>

            <div className="category-nav" role="tablist" aria-label="Product categories">
                {categories.map(cat => (
                    <button
                        key={cat}
                        role="tab"
                        aria-selected={selectedCategory === cat}
                        className={`category-folder ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className={`shop-layout ${!sidebarCollapsed ? 'has-sidebar' : ''}`}>
                {/* Filter Sidebar */}
                <FilterSidebar
                    products={products}
                    categories={categories.filter(c => c !== 'All')}
                    onFilterChange={handleFilterChange}
                    isOpen={showFilters}
                    onToggle={() => setShowFilters(false)}
                    onCollapsedChange={setSidebarCollapsed}
                />

                {/* Products Grid */}
                <main className="products-grid">
                    {/* Results count */}
                    <div className="results-header">
                        <span className="results-count">
                            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                        </span>
                    </div>

                    {isLoading ? (
                        <SkeletonGrid count={8} />
                    ) : filteredProducts.length > 0 ? (
                        <>
                            <div className="products-list">
                                {displayedProducts.map(product => (
                                    <div key={product.id} className="product-wrapper">
                                        <ProductCard product={product} />
                                        <button
                                            className="quick-view-btn"
                                            onClick={() => setQuickViewProduct(product)}
                                            aria-label={`Quick view ${product.name}`}
                                        >
                                            <FaEye /> Quick View
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Load More Button */}
                            {hasMore && (
                                <div className="load-more-container">
                                    <button className="load-more-btn" onClick={handleLoadMore}>
                                        Load More Products
                                    </button>
                                    <span className="load-more-count">
                                        Showing {displayedProducts.length} of {filteredProducts.length} products
                                    </span>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="empty-category">
                            <span className="empty-icon">🔍</span>
                            <p>No products found matching your filters.</p>
                            <button
                                className="reset-search-btn"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('All');
                                    setFilters({
                                        priceRange: { min: 0, max: 100000 },
                                        selectedRating: 0,
                                        selectedCategories: [],
                                        sortBy: ''
                                    });
                                }}
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </main>
            </div>

            {/* Recently Viewed Section */}
            <RecentlyViewed />

            {/* Quick View Modal */}
            <QuickViewModal
                product={quickViewProduct}
                isOpen={quickViewProduct !== null}
                onClose={() => setQuickViewProduct(null)}
            />
        </div>
    );
};

export default Home;
