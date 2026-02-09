import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import '../styles/QuickView.css';

/**
 * Quick View Modal - Preview product without leaving current page
 */
const QuickViewModal = ({ product, isOpen, onClose }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { addToast } = useToast();

    const isWishlisted = product ? isInWishlist(product.id) : false;

    // Close on escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEsc);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    if (!isOpen || !product) return null;

    const handleAddToCart = () => {
        addToCart(product);
        addToast(`Added ${product.name} to cart`);
        onClose();
    };

    const handleWishlist = () => {
        toggleWishlist(product.id);
        addToast(isWishlisted ? 'Removed from wishlist' : `Added ${product.name} to wishlist`);
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose();
    };

    const imageSrc = product.images?.[0] || product.image || 'https://placehold.co/400x400/f1f5f9/94a3b8?text=Product';
    const features = product.features?.slice(0, 4) || [];

    return (
        <div className="quickview-backdrop" onClick={handleBackdropClick}>
            <div className="quickview-modal" role="dialog" aria-modal="true" aria-labelledby="quickview-title">
                <button className="quickview-close" onClick={onClose} aria-label="Close quick view">
                    <FaTimes />
                </button>

                <div className="quickview-content">
                    {/* Product Image */}
                    <div className="quickview-image">
                        <img src={imageSrc} alt={product.name} />
                        {product.discount > 0 && (
                            <span className="quickview-badge">{product.discount}% OFF</span>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="quickview-info">
                        <span className="quickview-category">{product.category}</span>
                        <h2 id="quickview-title" className="quickview-name">{product.name}</h2>

                        <div className="quickview-rating">
                            <FaStar className="star-icon" />
                            <span>{product.rating}</span>
                            <span className="rating-text">/ 5.0</span>
                        </div>

                        <div className="quickview-price">
                            {product.discount > 0 && (
                                <span className="original-price">₹{product.originalPrice?.toLocaleString()}</span>
                            )}
                            <span className="current-price">₹{product.price.toLocaleString()}</span>
                        </div>

                        {product.description && (
                            <p className="quickview-description">{product.description}</p>
                        )}

                        {features.length > 0 && (
                            <ul className="quickview-features">
                                {features.map((f, i) => (
                                    <li key={i}>✓ {f}</li>
                                ))}
                            </ul>
                        )}

                        <div className="quickview-actions">
                            <button className="quickview-cart-btn" onClick={handleAddToCart}>
                                <FaShoppingCart /> Add to Cart
                            </button>
                            <button
                                className={`quickview-wishlist-btn ${isWishlisted ? 'active' : ''}`}
                                onClick={handleWishlist}
                                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                            >
                                <FaHeart />
                            </button>
                        </div>

                        <Link to={`/product/${product.id}`} className="quickview-details-link" onClick={onClose}>
                            <FaExternalLinkAlt /> View Full Details
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickViewModal;
