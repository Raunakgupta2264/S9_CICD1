import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Cart.css';
import { FaTrash, FaMinus, FaPlus, FaArrowRight, FaTag, FaTimes } from 'react-icons/fa';
import OfferTermsModal from '../components/OfferTermsModal';
import { offers } from '../data/offers';

const Cart = () => {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        cartTotal,
        clearCart,
        appliedOffer,
        offerError,
        applyOffer,
        removeOffer,
        discountAmount,
        finalTotal
    } = useCart();
    const { addToast } = useToast();
    const navigate = useNavigate();
    const [couponInput, setCouponInput] = useState('');
    const [showTermsFor, setShowTermsFor] = useState(null);

    const handleApplyOffer = (e) => {
        e.preventDefault();
        const code = couponInput.trim();
        if (!code) return;
        if (applyOffer(code)) {
            addToast(`Coupon ${code} applied!`);
            setCouponInput('');
        } else if (offerError) {
            addToast(offerError, 'error');
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything yet.</p>
                <button onClick={() => navigate('/shop')} className="continue-shopping">
                    Start Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <h2>Shopping Cart</h2>

            <div className="cart-layout">
                <div className="cart-items">
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.name} className="cart-item-img" />
                            <div className="cart-item-info">
                                <h3>{item.name}</h3>
                                <p className="item-price">₹{item.price.toLocaleString()}</p>
                            </div>
                            <div className="cart-controls">
                                <button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease"><FaMinus /></button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase"><FaPlus /></button>
                            </div>
                            <div className="item-total">
                                ₹{(item.price * item.quantity).toLocaleString()}
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="remove-btn" aria-label="Remove">
                                <FaTrash />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h3>Order Summary</h3>

                    <details className="available-offers">
                        <summary>Available offers</summary>
                        <ul>
                            {offers.map((o) => (
                                <li key={o.id}>
                                    <strong>{o.code}</strong> – {o.description}
                                    <button type="button" className="offer-terms-link-inline" onClick={() => setShowTermsFor(o)}>Terms</button>
                                </li>
                            ))}
                        </ul>
                    </details>

                    <div className="cart-coupon">
                        <form onSubmit={handleApplyOffer} className="coupon-form">
                            <div className="coupon-input-wrap">
                                <FaTag className="coupon-icon" aria-hidden="true" />
                                <input
                                    type="text"
                                    placeholder="Coupon code"
                                    value={couponInput}
                                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                                    className="coupon-input"
                                    aria-label="Coupon code"
                                />
                                <button type="submit" className="coupon-apply">Apply</button>
                            </div>
                            {offerError && <p className="coupon-error">{offerError}</p>}
                        </form>
                        {appliedOffer && (
                            <div className="applied-offer">
                                <span className="applied-offer-code">{appliedOffer.code}</span>
                                <span className="applied-offer-label">– {appliedOffer.title}</span>
                                <button type="button" className="offer-terms-link" onClick={() => setShowTermsFor(appliedOffer)}>
                                    Terms
                                </button>
                                <button type="button" className="remove-offer-btn" onClick={removeOffer} aria-label="Remove coupon">
                                    <FaTimes />
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>₹{cartTotal.toLocaleString()}</span>
                    </div>
                    {appliedOffer && discountAmount > 0 && (
                        <div className="summary-row summary-discount">
                            <span>Discount ({appliedOffer.code})</span>
                            <span>− ₹{discountAmount.toLocaleString()}</span>
                        </div>
                    )}
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>₹{finalTotal.toLocaleString()}</span>
                    </div>
                    <button onClick={() => navigate('/checkout')} className="checkout-btn">
                        Proceed to Checkout <FaArrowRight />
                    </button>
                </div>

                {showTermsFor && (
                    <OfferTermsModal offer={showTermsFor} onClose={() => setShowTermsFor(null)} />
                )}
            </div>
        </div>
    );
};

export default Cart;
