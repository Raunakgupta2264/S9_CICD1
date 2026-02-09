import { Link } from 'react-router-dom';
import { FaHome, FaSearch, FaSadTear } from 'react-icons/fa';
import '../styles/NotFound.css';

const NotFound = () => {
    return (
        <div className="not-found-container">
            <div className="not-found-content">
                <div className="not-found-illustration">
                    <span className="error-code">404</span>
                    <FaSadTear className="sad-icon" />
                </div>

                <h1>Oops! Page Not Found</h1>
                <p>
                    The page you're looking for doesn't exist or has been moved.
                    Don't worry, let's get you back on track!
                </p>

                <div className="not-found-actions">
                    <Link to="/shop" className="btn-primary">
                        <FaHome /> Go to Shop
                    </Link>
                    <Link to="/shop" className="btn-secondary">
                        <FaSearch /> Search Products
                    </Link>
                </div>

                <div className="helpful-links">
                    <h3>Helpful Links</h3>
                    <div className="link-grid">
                        <Link to="/shop">Browse Products</Link>
                        <Link to="/cart">View Cart</Link>
                        <Link to="/orders">My Orders</Link>
                        <Link to="/wishlist">Wishlist</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
