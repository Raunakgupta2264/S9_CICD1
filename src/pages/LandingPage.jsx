import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { offers } from '../data/offers';
import '../styles/LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();

    // Extract categories with a representative image
    const categories = Array.from(new Set(products.map(p => p.category))).map(cat => {
        const product = products.find(p => p.category === cat);
        return {
            name: cat,
            image: product ? product.image : 'https://via.placeholder.com/64'
        };
    });

    // Get highlighted products (e.g., top rated or high discount)
    const featuredProducts = products
        .filter(p => p.rating >= 4.7)
        .slice(0, 10);

    const handleCategoryClick = (category) => {
        // Navigate to shop with category filter (needs query param support in Home.jsx or state)
        // For now, we will navigate and let the user filter manually or implement param handling later
        // A better way is to pass state if Home.jsx supports it, or URL params
        navigate('/shop', { state: { category } });
    };

    return (
        <div className="landing-container">
            {/* Categories Header (Flipkart style) */}
            <div className="categories-section">
                <div className="categories-container">
                    {categories.map((cat, index) => (
                        <div 
                            key={index} 
                            className="category-item" 
                            onClick={() => handleCategoryClick(cat.name)}
                        >
                            <img src={cat.image} alt={cat.name} className="category-image" />
                            <span className="category-name">{cat.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Hero Banner */}
            <div className="hero-slider">
                <div className="hero-content">
                    <h1>Mega Sale is Live!</h1>
                    <p>Up to 80% Off on Top Brands</p>
                    <button className="cta-button" onClick={() => navigate('/shop')}>
                        Shop Now
                    </button>
                </div>
            </div>

            {/* Offers Section */}
            <div className="offers-section-container">
                <h2 className="section-title">Exclusive Offers</h2>
                <div className="offers-grid">
                    {offers.map(offer => (
                        <div key={offer.id} className="offer-card">
                            <div className="offer-title">{offer.title}</div>
                            <div className="offer-description">{offer.description}</div>
                            <div className="offer-code">Code: {offer.code}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Featured Products */}
            <div className="featured-section">
                <div className="featured-header">
                    <h2 className="section-title">Top Rated Products</h2>
                    <button className="view-all-btn" onClick={() => navigate('/shop')}>View All</button>
                </div>
                <div className="product-scroll">
                    {featuredProducts.map(product => (
                        <div 
                            key={product.id} 
                            className="scroll-card"
                            onClick={() => navigate(`/product/${product.id}`)}
                        >
                            <img src={product.image} alt={product.name} className="scroll-img" />
                            <div className="scroll-name">{product.name}</div>
                            <div className="scroll-details">
                                <span className="scroll-price">₹{product.price.toLocaleString()}</span>
                                {product.discount > 0 && (
                                    <span className="scroll-discount">{product.discount}% Off</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
             {/* New Arrivals (Just taking the last few products) */}
             <div className="featured-section">
                <div className="featured-header">
                    <h2 className="section-title">New Arrivals</h2>
                    <button className="view-all-btn" onClick={() => navigate('/shop')}>View All</button>
                </div>
                <div className="product-scroll">
                    {products.slice(0, 8).map(product => ( // Just taking first 8 for demo
                        <div 
                            key={product.id} 
                            className="scroll-card"
                            onClick={() => navigate(`/product/${product.id}`)}
                        >
                            <img src={product.image} alt={product.name} className="scroll-img" />
                            <div className="scroll-name">{product.name}</div>
                            <div className="scroll-details">
                                <span className="scroll-price">₹{product.price.toLocaleString()}</span>
                                {product.discount > 0 && (
                                    <span className="scroll-discount">{product.discount}% Off</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
