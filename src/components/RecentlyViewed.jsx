import { Link } from 'react-router-dom';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { FaStar, FaTimes } from 'react-icons/fa';
import '../styles/RecentlyViewed.css';

/**
 * Recently Viewed Products Section
 * Shows products the user has recently viewed
 */
const RecentlyViewed = ({ excludeProductId = null }) => {
    const { recentlyViewed, clearRecentlyViewed } = useRecentlyViewed();

    // Filter out current product if on product details page
    const products = excludeProductId
        ? recentlyViewed.filter(p => p.id !== excludeProductId)
        : recentlyViewed;

    if (products.length === 0) return null;

    return (
        <section className="recently-viewed">
            <div className="recently-viewed__header">
                <h2 className="recently-viewed__title">Recently Viewed</h2>
                <button
                    className="recently-viewed__clear"
                    onClick={clearRecentlyViewed}
                    aria-label="Clear recently viewed"
                >
                    <FaTimes /> Clear
                </button>
            </div>

            <div className="recently-viewed__grid">
                {products.slice(0, 6).map(product => (
                    <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        className="recently-viewed__card"
                    >
                        <div className="recently-viewed__image">
                            <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                            />
                        </div>
                        <div className="recently-viewed__info">
                            <span className="recently-viewed__category">{product.category}</span>
                            <h3 className="recently-viewed__name">{product.name}</h3>
                            <div className="recently-viewed__meta">
                                <span className="recently-viewed__price">₹{product.price.toLocaleString()}</span>
                                <span className="recently-viewed__rating">
                                    <FaStar /> {product.rating}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default RecentlyViewed;
