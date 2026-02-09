import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Checkout.css';
import { FaLock, FaCheckCircle, FaTag } from 'react-icons/fa';
import OfferTermsModal from '../components/OfferTermsModal';

const Checkout = () => {
    const { cartItems, cartTotal, finalTotal, appliedOffer, discountAmount, clearCart } = useCart();
    const { createOrder } = useOrders();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: '',
        zip: '',
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
        upiId: ''
    });
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [showOfferTerms, setShowOfferTerms] = useState(false);
    const [createdOrder, setCreatedOrder] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Create order before clearing cart
        const shippingInfo = {
            name: formData.name,
            address: formData.address,
            city: formData.city,
            zip: formData.zip
        };

        // Simulate payment processing
        setTimeout(() => {
            const order = createOrder(cartItems, shippingInfo, paymentMethod);
            setCreatedOrder(order);
            setIsProcessing(false);
            setIsSuccess(true);
            clearCart();
        }, 2000);
    };

    if (isSuccess) {
        return (
            <div className="checkout-success">
                <FaCheckCircle className="success-icon" />
                <h2>Order Confirmed!</h2>
                <p>Thank you for your purchase. Your order has been placed successfully.</p>
                {createdOrder && (
                    <p className="order-id">Order ID: <strong>{createdOrder.id}</strong></p>
                )}
                <div className="success-actions">
                    <Link to="/orders" className="view-orders-btn">View My Orders</Link>
                    <button onClick={() => navigate('/shop')} className="back-home-btn">
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="checkout-container">
            <h2>Checkout</h2>
            <div className="checkout-grid">
                <form onSubmit={handleSubmit} className="checkout-form">
                    <div className="form-section">
                        <h3>Shipping Details</h3>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input name="name" placeholder="e.g. John Doe" required value={formData.name} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <input name="address" placeholder="e.g. 123 Main Street, Apt 4B" required value={formData.address} onChange={handleChange} />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>City</label>
                                <input name="city" placeholder="e.g. Mumbai" required value={formData.city} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>ZIP / Postal Code</label>
                                <input name="zip" placeholder="e.g. 400001" required value={formData.zip} onChange={handleChange} />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Payment Method <FaLock className="lock-icon" /></h3>
                        <div className="payment-methods">
                            <label className={`payment-method-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                                <input
                                    type="radio"
                                    name="paymentOn"
                                    value="card"
                                    checked={paymentMethod === 'card'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <span className="payment-method-label">Credit/Debit Card</span>
                            </label>
                            <label className={`payment-method-option ${paymentMethod === 'upi' ? 'selected' : ''}`}>
                                <input
                                    type="radio"
                                    name="paymentOn"
                                    value="upi"
                                    checked={paymentMethod === 'upi'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <span className="payment-method-label">UPI</span>
                            </label>
                            <label className={`payment-method-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                                <input
                                    type="radio"
                                    name="paymentOn"
                                    value="cod"
                                    checked={paymentMethod === 'cod'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <span className="payment-method-label">Cash on Delivery</span>
                            </label>
                        </div>

                        {paymentMethod === 'card' && (
                            <div className="card-details animate-fade-in">
                                <div className="form-group">
                                    <label>Cardholder Name</label>
                                    <input name="cardName" required value={formData.cardName} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Card Number</label>
                                    <input name="cardNumber" type="tel" placeholder="0000 0000 0000 0000" required value={formData.cardNumber} onChange={handleChange} />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Expiry Date</label>
                                        <input name="expiry" placeholder="MM/YY" required value={formData.expiry} onChange={handleChange} />
                                    </div>
                                    <div className="form-group">
                                        <label>CVV</label>
                                        <input name="cvv" type="password" placeholder="123" required value={formData.cvv} onChange={handleChange} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {paymentMethod === 'upi' && (
                            <div className="upi-details animate-fade-in">
                                <div className="form-group">
                                    <label>UPI ID</label>
                                    <input
                                        name="upiId"
                                        placeholder="username@bank"
                                        required
                                        value={formData.upiId}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        )}

                        {paymentMethod === 'cod' && (
                            <div className="cod-message animate-fade-in">
                                <FaCheckCircle />
                                <div>
                                    You can pay with cash upon delivery.
                                </div>
                            </div>
                        )}
                    </div>

                    <button type="submit" className="pay-btn" disabled={isProcessing}>
                        {isProcessing ? 'Processing...' : paymentMethod === 'cod' ? 'Place Order' : `Pay ₹${finalTotal.toLocaleString()}`}
                    </button>
                </form>

                <div className="bg-summary">
                    <h3>Order Total</h3>
                    <div className="summary-line">
                        <span>Subtotal</span>
                        <span>₹{cartTotal.toLocaleString()}</span>
                    </div>
                    {appliedOffer && discountAmount > 0 && (
                        <div className="summary-line summary-line-discount">
                            <span>Discount ({appliedOffer.code})</span>
                            <span>− ₹{discountAmount.toLocaleString()}</span>
                        </div>
                    )}
                    <div className="total-amount">₹{finalTotal.toLocaleString()}</div>
                    {appliedOffer && (
                        <p className="offer-terms-checkout">
                            <FaTag /> <button type="button" className="offer-terms-btn" onClick={() => setShowOfferTerms(true)}>View offer terms</button>
                        </p>
                    )}
                    <p className="secure-note"><FaLock /> Secure Checkout</p>
                </div>

                {showOfferTerms && appliedOffer && (
                    <OfferTermsModal offer={appliedOffer} onClose={() => setShowOfferTerms(false)} />
                )}
            </div>
        </div>
    );
};

export default Checkout;
