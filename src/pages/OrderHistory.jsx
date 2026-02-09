import { Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { FaBox, FaTruck, FaCheck, FaChevronRight, FaShoppingBag } from 'react-icons/fa';
import '../styles/OrderHistory.css';

/**
 * Order History Page
 * Displays all past orders with status tracking
 */
const OrderHistory = () => {
    const { orders } = useOrders();

    const getStatusIcon = (status) => {
        switch (status) {
            case 'confirmed': return <FaBox />;
            case 'shipped': return <FaTruck />;
            case 'delivered': return <FaCheck />;
            default: return <FaBox />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return '#3b82f6';
            case 'shipped': return '#f59e0b';
            case 'delivered': return '#22c55e';
            default: return '#64748b';
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (orders.length === 0) {
        return (
            <div className="order-history">
                <h1 className="order-history__title">My Orders</h1>
                <div className="order-history__empty">
                    <FaShoppingBag className="empty-icon" />
                    <h2>No orders yet</h2>
                    <p>When you make a purchase, your orders will appear here.</p>
                    <Link to="/shop" className="empty-cta">Start Shopping</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="order-history">
            <h1 className="order-history__title">My Orders</h1>
            <p className="order-history__subtitle">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>

            <div className="order-history__list">
                {orders.map(order => (
                    <article key={order.id} className="order-card">
                        <div className="order-card__header">
                            <div className="order-card__id">
                                <span className="label">Order ID</span>
                                <span className="value">{order.id}</span>
                            </div>
                            <div className="order-card__date">
                                <span className="label">Placed on</span>
                                <span className="value">{formatDate(order.createdAt)}</span>
                            </div>
                            <div className="order-card__total">
                                <span className="label">Total</span>
                                <span className="value">₹{order.total.toLocaleString()}</span>
                            </div>
                            <div
                                className="order-card__status"
                                style={{ '--status-color': getStatusColor(order.status) }}
                            >
                                {getStatusIcon(order.status)}
                                <span>{order.status}</span>
                            </div>
                        </div>

                        <div className="order-card__items">
                            {order.items.slice(0, 3).map((item, idx) => (
                                <div key={idx} className="order-item">
                                    <img
                                        src={item.image || 'https://placehold.co/80x80/f1f5f9/94a3b8?text=Product'}
                                        alt={item.name}
                                    />
                                    <div className="order-item__info">
                                        <span className="order-item__name">{item.name}</span>
                                        <span className="order-item__meta">
                                            Qty: {item.quantity} × ₹{item.price.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            ))}
                            {order.items.length > 3 && (
                                <div className="order-item order-item--more">
                                    +{order.items.length - 3} more item{order.items.length - 3 > 1 ? 's' : ''}
                                </div>
                            )}
                        </div>

                        <div className="order-card__footer">
                            <div className="order-card__delivery">
                                {order.status === 'delivered' ? (
                                    <span className="delivered">✓ Delivered</span>
                                ) : (
                                    <span>Expected by <strong>{order.estimatedDelivery}</strong></span>
                                )}
                            </div>
                            <Link to={`/product/${order.items[0]?.id}`} className="order-card__action">
                                View Details <FaChevronRight />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default OrderHistory;
