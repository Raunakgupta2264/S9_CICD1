import { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

const STORAGE_KEY = 'shipkart_orders';

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // Persist to localStorage
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
        } catch (e) {
            console.warn('Failed to save orders:', e);
        }
    }, [orders]);

    // Create a new order
    const createOrder = (cartItems, shippingInfo, paymentMethod) => {
        const order = {
            id: `ORD-${Date.now()}`,
            items: cartItems.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.images?.[0] || item.image
            })),
            total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
            status: 'confirmed',
            statusHistory: [
                { status: 'confirmed', date: new Date().toISOString(), message: 'Order confirmed' }
            ],
            shippingInfo,
            paymentMethod,
            createdAt: new Date().toISOString(),
            estimatedDelivery: getEstimatedDelivery()
        };

        setOrders(prev => [order, ...prev]);
        return order;
    };

    // Get estimated delivery (3-7 days from now)
    const getEstimatedDelivery = () => {
        const date = new Date();
        date.setDate(date.getDate() + Math.floor(Math.random() * 5) + 3);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'short',
            day: 'numeric'
        });
    };

    // Update order status
    const updateOrderStatus = (orderId, status, message) => {
        setOrders(prev => prev.map(order => {
            if (order.id === orderId) {
                return {
                    ...order,
                    status,
                    statusHistory: [
                        ...order.statusHistory,
                        { status, date: new Date().toISOString(), message }
                    ]
                };
            }
            return order;
        }));
    };

    // Get order by ID
    const getOrder = (orderId) => {
        return orders.find(order => order.id === orderId);
    };

    const value = {
        orders,
        createOrder,
        updateOrderStatus,
        getOrder
    };

    return (
        <OrderContext.Provider value={value}>
            {children}
        </OrderContext.Provider>
    );
};
