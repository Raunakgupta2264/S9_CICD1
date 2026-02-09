import { useState, useEffect, useMemo } from 'react';
import { FaStar, FaFilter, FaTimes, FaChevronDown, FaChevronUp, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import '../styles/FilterSidebar.css';

/**
 * Advanced Filter Sidebar with Collapse Feature
 * Can be minimized to a floating button in the corner
 */
const FilterSidebar = ({
    products,
    onFilterChange,
    categories = [],
    isOpen = true,
    onToggle,
    onCollapsedChange
}) => {
    // Collapsed state - sidebar minimized to corner
    const [isCollapsed, setIsCollapsed] = useState(false);

    // Notify parent when collapsed state changes
    useEffect(() => {
        if (onCollapsedChange) {
            onCollapsedChange(isCollapsed);
        }
    }, [isCollapsed, onCollapsedChange]);

    // Filter states
    const [priceRange, setPriceRange] = useState({ min: 0, max: 100000 });
    const [selectedRating, setSelectedRating] = useState(0);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [sortBy, setSortBy] = useState('');

    // Accordion states
    const [openSections, setOpenSections] = useState({
        price: true,
        rating: true,
        category: true,
        sort: true
    });

    // Calculate min/max prices from products
    const priceStats = useMemo(() => {
        if (!products || products.length === 0) return { min: 0, max: 100000 };
        const prices = products.map(p => p.price);
        return {
            min: Math.min(...prices),
            max: Math.max(...prices)
        };
    }, [products]);

    // Initialize price range on mount
    useEffect(() => {
        setPriceRange({ min: priceStats.min, max: priceStats.max });
    }, [priceStats]);

    // Apply filters
    useEffect(() => {
        onFilterChange({
            priceRange,
            selectedRating,
            selectedCategories,
            sortBy
        });
    }, [priceRange, selectedRating, selectedCategories, sortBy, onFilterChange]);

    const toggleSection = (section) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const handleCategoryToggle = (category) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const clearAllFilters = () => {
        setPriceRange({ min: priceStats.min, max: priceStats.max });
        setSelectedRating(0);
        setSelectedCategories([]);
        setSortBy('');
    };

    const hasActiveFilters =
        priceRange.min > priceStats.min ||
        priceRange.max < priceStats.max ||
        selectedRating > 0 ||
        selectedCategories.length > 0 ||
        sortBy !== '';

    const activeFilterCount =
        (priceRange.min > priceStats.min || priceRange.max < priceStats.max ? 1 : 0) +
        (selectedRating > 0 ? 1 : 0) +
        selectedCategories.length +
        (sortBy !== '' ? 1 : 0);

    // Floating collapsed button
    if (isCollapsed) {
        return (
            <button
                className="filter-floating-btn"
                onClick={() => setIsCollapsed(false)}
                aria-label="Open filters"
            >
                <FaFilter />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                    <span className="filter-floating-badge">{activeFilterCount}</span>
                )}
                <FaChevronRight className="expand-icon" />
            </button>
        );
    }

    return (
        <aside className={`filter-sidebar ${isOpen ? 'is-open' : ''}`}>
            <div className="filter-sidebar__header">
                <h2><FaFilter /> Filters</h2>
                <div className="filter-sidebar__actions">
                    {hasActiveFilters && (
                        <button className="filter-sidebar__clear" onClick={clearAllFilters}>
                            <FaTimes /> Clear
                        </button>
                    )}
                    <button
                        className="filter-sidebar__collapse"
                        onClick={() => setIsCollapsed(true)}
                        title="Minimize filters"
                    >
                        <FaChevronLeft />
                    </button>
                </div>
                {onToggle && (
                    <button className="filter-sidebar__close" onClick={onToggle}>
                        <FaTimes />
                    </button>
                )}
            </div>

            {/* Sort By */}
            <div className="filter-section">
                <button
                    className="filter-section__header"
                    onClick={() => toggleSection('sort')}
                >
                    <span>Sort By</span>
                    {openSections.sort ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {openSections.sort && (
                    <div className="filter-section__content">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="filter-select"
                        >
                            <option value="">Default</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                            <option value="name">Name: A-Z</option>
                        </select>
                    </div>
                )}
            </div>

            {/* Price Range */}
            <div className="filter-section">
                <button
                    className="filter-section__header"
                    onClick={() => toggleSection('price')}
                >
                    <span>Price Range</span>
                    {openSections.price ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {openSections.price && (
                    <div className="filter-section__content">
                        <div className="price-inputs">
                            <div className="price-input">
                                <label>Min</label>
                                <input
                                    type="number"
                                    value={priceRange.min}
                                    onChange={(e) => setPriceRange(prev => ({
                                        ...prev,
                                        min: Math.max(0, Number(e.target.value))
                                    }))}
                                    min={0}
                                />
                            </div>
                            <span className="price-separator">—</span>
                            <div className="price-input">
                                <label>Max</label>
                                <input
                                    type="number"
                                    value={priceRange.max}
                                    onChange={(e) => setPriceRange(prev => ({
                                        ...prev,
                                        max: Number(e.target.value)
                                    }))}
                                />
                            </div>
                        </div>
                        <input
                            type="range"
                            min={priceStats.min}
                            max={priceStats.max}
                            value={priceRange.max}
                            onChange={(e) => setPriceRange(prev => ({
                                ...prev,
                                max: Number(e.target.value)
                            }))}
                            className="price-slider"
                        />
                    </div>
                )}
            </div>

            {/* Rating Filter */}
            <div className="filter-section">
                <button
                    className="filter-section__header"
                    onClick={() => toggleSection('rating')}
                >
                    <span>Customer Rating</span>
                    {openSections.rating ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {openSections.rating && (
                    <div className="filter-section__content">
                        {[4, 3, 2, 1].map(rating => (
                            <label key={rating} className="rating-option">
                                <input
                                    type="radio"
                                    name="rating"
                                    checked={selectedRating === rating}
                                    onChange={() => setSelectedRating(rating)}
                                />
                                <span className="rating-stars">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className={i < rating ? 'filled' : 'empty'}
                                        />
                                    ))}
                                </span>
                                <span className="rating-text">& Up</span>
                            </label>
                        ))}
                        {selectedRating > 0 && (
                            <button
                                className="rating-clear"
                                onClick={() => setSelectedRating(0)}
                            >
                                Clear rating filter
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Category Filter */}
            {categories.length > 0 && (
                <div className="filter-section">
                    <button
                        className="filter-section__header"
                        onClick={() => toggleSection('category')}
                    >
                        <span>Category</span>
                        {openSections.category ? <FaChevronUp /> : <FaChevronDown />}
                    </button>
                    {openSections.category && (
                        <div className="filter-section__content">
                            {categories.map(category => (
                                <label key={category} className="category-option">
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(category)}
                                        onChange={() => handleCategoryToggle(category)}
                                    />
                                    <span className="checkmark"></span>
                                    <span className="category-name">{category}</span>
                                </label>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </aside>
    );
};

export default FilterSidebar;
