import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import '../styles/ProductCard.css';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { addToast } = useToast();

    const images = useMemo(() => {
        if (product.images && product.images.length > 0) return product.images;
        return [product.image];
    }, [product]);

    const features = product.features || [];
    const featurePreview = features.slice(0, 3);

    const [activeIndex, setActiveIndex] = useState(0);
    const isWishlisted = isInWishlist(product.id);

    const fallbackSrc = 'https://placehold.co/800x800/f1f5f9/94a3b8?text=Product';
    const handleImageError = (e) => {
        if (e.target.src !== fallbackSrc) e.target.src = fallbackSrc;
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
        addToast(`Added ${product.name} to cart`);
    };

    const handleWishlistClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product.id);
        if (isWishlisted) {
            addToast(`Removed from wishlist`);
        } else {
            addToast(`Added ${product.name} to wishlist`);
        }
    };

    return (
        <Link to={`/product/${product.id}`} className="product-card" data-testid="product-card">
            <div className="product-card__image-wrap">
                <div className="product-card__gallery">
                    {images.map((src, i) => (
                        <img
                            key={i}
                            src={src}
                            alt={`${product.name} — view ${i + 1}`}
                            loading="lazy"
                            className={`product-card__main-img ${i === activeIndex ? 'is-active' : ''}`}
                            onError={handleImageError}
                        />
                    ))}
                </div>
                <button
                    type="button"
                    className={`product-card__wishlist ${isWishlisted ? 'is-active' : ''}`}
                    onClick={handleWishlistClick}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    <FaHeart aria-hidden="true" />
                </button>
                {product.discount > 0 && (
                    <div className="product-card__discount-badge">
                        {product.discount}% OFF
                    </div>
                )}
                {product.offer && (
                    <div className="product-card__offer-label">
                        {product.offer}
                    </div>
                )}
                {/* Stock Indicators */}
                {product.stock === 0 && (
                    <div className="product-card__stock-badge out-of-stock">
                        Out of Stock
                    </div>
                )}
                {product.stock > 0 && product.stock <= 5 && (
                    <div className="product-card__stock-badge low-stock">
                        Only {product.stock} left!
                    </div>
                )}
                {images.length > 1 && (
                    <div className="product-card__thumbnails" role="tablist" aria-label="Product image gallery">
                        {images.slice(0, 4).map((src, i) => (
                            <button
                                key={i}
                                type="button"
                                role="tab"
                                aria-selected={i === activeIndex}
                                aria-label={`View image ${i + 1}`}
                                className={`product-card__thumb ${i === activeIndex ? 'is-active' : ''}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    setActiveIndex(i);
                                }}
                            >
                                <img src={src} alt="" loading="lazy" onError={(e) => { if (e.target.src !== fallbackSrc) e.target.src = fallbackSrc; }} />
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className="product-card__info">
                <span className="product-card__category">{product.category}</span>
                <h3 className="product-card__title">{product.name}</h3>
                <div className="product-card__rating" aria-label={`Rating: ${product.rating} out of 5`}>
                    ★ {product.rating}
                </div>
                {featurePreview.length > 0 && (
                    <div className="product-card__features-wrap">
                        <span className="product-card__features-label">Features</span>
                        <ul className="product-card__features" aria-label="Product features">
                            {featurePreview.map((f, i) => (
                                <li key={i}>{f}</li>
                            ))}
                        </ul>
                    </div>
                )}
                <div className="product-card__footer">
                    <div className="product-card__price-wrap">
                        {product.discount > 0 && (
                            <span className="product-card__original-price">₹{product.originalPrice.toLocaleString()}</span>
                        )}
                        <span className="product-card__price">₹{product.price.toLocaleString()}</span>
                    </div>
                    <button
                        type="button"
                        className="product-card__add-btn"
                        onClick={handleAddToCart}
                        title="Add to Cart"
                        aria-label={`Add ${product.name} to cart`}
                    >
                        <FaShoppingCart aria-hidden="true" /> Add
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
