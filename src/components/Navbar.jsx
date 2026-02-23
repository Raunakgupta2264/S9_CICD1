import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';
import {
    FaShoppingCart, FaUser, FaSignOutAlt, FaHeart, FaBox,
    FaBars, FaTimes, FaSearch, FaUserCircle
} from 'react-icons/fa';
import '../styles/Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const { wishlistCount } = useWishlist();
    const navigate = useNavigate();

    // Mobile menu state
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Search state
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const searchRef = useRef(null);

    const handleLogout = () => {
        logout();
        setIsMobileMenuOpen(false);
        navigate('/');
    };

    // Handle search
    useEffect(() => {
        if (searchQuery.trim().length > 1) {
            const query = searchQuery.toLowerCase();
            const filtered = products
                .filter(p =>
                    p.name.toLowerCase().includes(query) ||
                    p.category.toLowerCase().includes(query)
                )
                .slice(0, 5);
            setSearchResults(filtered);
            setShowSearchResults(true);
        } else {
            setSearchResults([]);
            setShowSearchResults(false);
        }
    }, [searchQuery]);

    // Close search results on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setShowSearchResults(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleResultClick = (productId) => {
        setSearchQuery('');
        setShowSearchResults(false);
        setIsMobileMenuOpen(false);
        navigate(`/product/${productId}`);
    };

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <>
            <nav className="navbar">
                <div className="nav-container">
                    {/* Hamburger Button */}
                    <button
                        className="hamburger-btn"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>

                    {/* Brand */}
                    <div className="nav-brand">
                        <Link to="/" className="nav-logo">ShipKart</Link>
                        <Link to="/shop" className="nav-link desktop-only">Shop</Link>
                        <Link to="/founder" className="nav-link desktop-only">Our Story</Link>
                    </div>

                    {/* Global Search */}
                    <div className="nav-search" ref={searchRef}>
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {showSearchResults && searchResults.length > 0 && (
                            <div className="search-dropdown">
                                {searchResults.map(product => (
                                    <div
                                        key={product.id}
                                        className="search-result-item"
                                        onClick={() => handleResultClick(product.id)}
                                    >
                                        <img src={product.image} alt={product.name} />
                                        <div className="result-info">
                                            <span className="result-name">{product.name}</span>
                                            <span className="result-price">₹{product.price.toLocaleString()}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Desktop Actions */}
                    <div className="nav-actions">
                        {user ? (
                            <div className="nav-user">
                                <span className="welcome-text">Hi, {user.name}</span>
                                <button onClick={handleLogout} className="icon-btn" title="Logout">
                                    <FaSignOutAlt />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="icon-btn" title="Login">
                                <FaUser />
                            </Link>
                        )}

                        <Link to="/profile" className="cart-btn desktop-only" title="Profile">
                            <FaUserCircle />
                        </Link>
                        <Link to="/orders" className="cart-btn" title="My Orders">
                            <FaBox />
                        </Link>
                        <Link to="/cart" className="cart-btn" title="Cart">
                            <FaShoppingCart />
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </Link>
                        <Link to="/wishlist" className="cart-btn" title="Wishlist">
                            <FaHeart />
                            {wishlistCount > 0 && <span className="cart-badge">{wishlistCount}</span>}
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}
                onClick={closeMobileMenu}
            />

            {/* Mobile Menu Drawer */}
            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <div className="mobile-menu-header">
                    <span className="mobile-menu-logo">ShipKart</span>
                    <button className="close-menu-btn" onClick={closeMobileMenu}>
                        <FaTimes />
                    </button>
                </div>

                {user && (
                    <div className="mobile-user-info">
                        <FaUserCircle className="user-avatar" />
                        <span>Hi, {user.name}</span>
                    </div>
                )}

                <nav className="mobile-nav-links">
                    <Link to="/shop" onClick={closeMobileMenu}>
                        <FaSearch /> Browse Shop
                    </Link>
                    <Link to="/profile" onClick={closeMobileMenu}>
                        <FaUserCircle /> My Profile
                    </Link>
                    <Link to="/orders" onClick={closeMobileMenu}>
                        <FaBox /> My Orders
                    </Link>
                    <Link to="/cart" onClick={closeMobileMenu}>
                        <FaShoppingCart /> Cart {cartCount > 0 && `(${cartCount})`}
                    </Link>
                    <Link to="/wishlist" onClick={closeMobileMenu}>
                        <FaHeart /> Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
                    </Link>
                    <Link to="/founder" onClick={closeMobileMenu}>
                        <FaUser /> Our Story
                    </Link>
                </nav>

                <div className="mobile-menu-footer">
                    {user ? (
                        <button className="mobile-logout-btn" onClick={handleLogout}>
                            <FaSignOutAlt /> Logout
                        </button>
                    ) : (
                        <Link to="/login" className="mobile-login-btn" onClick={closeMobileMenu}>
                            <FaUser /> Login
                        </Link>
                    )}
                </div>
            </div>
        </>
    );
};

export default Navbar;
