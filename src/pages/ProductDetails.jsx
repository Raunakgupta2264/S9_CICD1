import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { FaShoppingCart, FaArrowLeft, FaStar, FaHeart, FaCheck } from 'react-icons/fa';
import ReviewSection from '../components/ReviewSection';
import RecentlyViewed from '../components/RecentlyViewed';
import ImageZoom from '../components/ImageZoom';
import '../styles/ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { addToast } = useToast();
    const { addToRecentlyViewed } = useRecentlyViewed();

    const product = products.find((p) => p.id === parseInt(id));

    // Track recently viewed
    useEffect(() => {
        if (product) {
            addToRecentlyViewed(product);
        }
    }, [product, addToRecentlyViewed]);

    const images = useMemo(() => {
        if (!product) return [];
        if (product.images && product.images.length > 0) return product.images;
        return [product.image];
    }, [product]);

    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const isWishlisted = product ? isInWishlist(product.id) : false;

    const handleAddToCart = () => {
        addToCart(product);
        addToast(`Added ${product.name} to cart`);
    };

    const handleWishlist = () => {
        toggleWishlist(product.id);
        addToast(isWishlisted ? 'Removed from wishlist' : `Added ${product.name} to wishlist`);
    };

    if (!product) {
        return (
            <div className="product-not-found">
                <h2>Product not found</h2>
                <button onClick={() => navigate('/shop')}>Back to Shop</button>
            </div>
        );
    }

    const features = product.features || [];
    const fallbackSrc = 'https://placehold.co/800x800/f1f5f9/94a3b8?text=Product';

    return (
        <div className="details-container">
            <button onClick={() => navigate(-1)} className="back-btn">
                <FaArrowLeft /> Back
            </button>

            <div className="details-grid">
                <div className="details-gallery">
                    <div className="details-image">
                        <ImageZoom
                            src={images[activeImageIndex]}
                            alt={`${product.name} — view ${activeImageIndex + 1}`}
                            fallbackSrc={fallbackSrc}
                        />
                    </div>
                    {images.length > 1 && (
                        <div className="details-thumbnails" role="tablist" aria-label="Product gallery">
                            {images.map((src, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    role="tab"
                                    aria-selected={i === activeImageIndex}
                                    aria-label={`View image ${i + 1}`}
                                    className={`details-thumb ${i === activeImageIndex ? 'is-active' : ''}`}
                                    onClick={() => setActiveImageIndex(i)}
                                >
                                    <img src={src} alt="" loading="lazy" onError={(e) => { if (e.target.src !== fallbackSrc) e.target.src = fallbackSrc; }} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="details-info">
                    <span className="details-category">{product.category}</span>
                    <h1>{product.name}</h1>

                    <div className="details-rating">
                        <FaStar /> {product.rating} / 5.0
                    </div>

                    <div className="details-price">₹{product.price.toLocaleString()}</div>

                    {(product.acceptReturns || product.acceptExchange) && (
                        <div className="details-accept" role="status">
                            {product.acceptReturns && <span>Returns accepted</span>}
                            {product.acceptReturns && product.acceptExchange && <span className="details-accept-sep">•</span>}
                            {product.acceptExchange && <span>Exchange accepted</span>}
                        </div>
                    )}

                    <p className="details-description">{product.description}</p>

                    {features.length > 0 && (
                        <div className="details-features">
                            <h3 className="details-features-title">Features</h3>
                            <ul className="details-features-list">
                                {features.map((f, i) => (
                                    <li key={i}>
                                        <FaCheck className="details-features-icon" aria-hidden="true" />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="details-actions">
                        <button className="details-add-btn" onClick={handleAddToCart}>
                            <FaShoppingCart /> Add to Cart
                        </button>
                        <button
                            type="button"
                            className={`details-wishlist-btn ${isWishlisted ? 'is-active' : ''}`}
                            onClick={handleWishlist}
                            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                            title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                        >
                            <FaHeart />
                        </button>
                    </div>
                </div>
            </div>

            <ReviewSection productId={product.id} productRating={product.rating} />

            {/* Recently Viewed Section */}
            <RecentlyViewed excludeProductId={product.id} />
        </div >
    );
};

export default ProductDetails;
