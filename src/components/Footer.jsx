import { Link } from 'react-router-dom';
import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaHeart
} from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Brand & Description */}
                <div className="footer-section footer-brand">
                    <h3 className="footer-logo">ShipKart</h3>
                    <p className="footer-tagline">
                        Your one-stop destination for premium quality products.
                        Curated collection of lifestyle essentials for the modern individual.
                    </p>
                    <div className="footer-social">
                        <a href="#" aria-label="Facebook" className="social-link">
                            <FaFacebookF />
                        </a>
                        <a href="#" aria-label="Twitter" className="social-link">
                            <FaTwitter />
                        </a>
                        <a href="#" aria-label="Instagram" className="social-link">
                            <FaInstagram />
                        </a>
                        <a href="#" aria-label="LinkedIn" className="social-link">
                            <FaLinkedinIn />
                        </a>
                        <a href="#" aria-label="YouTube" className="social-link">
                            <FaYoutube />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="footer-section">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-links">
                        <li><Link to="/shop">Shop</Link></li>
                        <li><Link to="/orders">My Orders</Link></li>
                        <li><Link to="/wishlist">Wishlist</Link></li>
                        <li><Link to="/cart">Cart</Link></li>
                        <li><Link to="/founder">About Us</Link></li>
                    </ul>
                </div>

                {/* Categories */}
                <div className="footer-section">
                    <h4 className="footer-heading">Categories</h4>
                    <ul className="footer-links">
                        <li><Link to="/shop">Mobiles</Link></li>
                        <li><Link to="/shop">Laptops</Link></li>
                        <li><Link to="/shop">Fashion</Link></li>
                        <li><Link to="/shop">Watches</Link></li>
                        <li><Link to="/shop">Home Decor</Link></li>
                    </ul>
                </div>

                {/* Policies */}
                <div className="footer-section">
                    <h4 className="footer-heading">Policies</h4>
                    <ul className="footer-links">
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Return Policy</a></li>
                        <li><a href="#">Shipping Info</a></li>
                        <li><a href="#">FAQs</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="footer-section">
                    <h4 className="footer-heading">Contact Us</h4>
                    <ul className="footer-contact">
                        <li>
                            <FaMapMarkerAlt />
                            <span>123 Commerce Street, Mumbai, India</span>
                        </li>
                        <li>
                            <FaPhone />
                            <span>+91 1800-123-4567</span>
                        </li>
                        <li>
                            <FaEnvelope />
                            <span>support@shipkart.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <p>© {currentYear} ShipKart. All rights reserved.</p>
                    <p className="made-with-love">
                        Made with <FaHeart className="heart-icon" /> in India
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
