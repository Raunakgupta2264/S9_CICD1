import { createContext, useState, useContext, useMemo, useEffect } from 'react';
import { getOfferByCode, calculateDiscount } from '../data/offers';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

// Helper to safely parse JSON from localStorage
const getStoredCart = () => {
    try {
        const stored = localStorage.getItem('shipkart_cart');
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(getStoredCart);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [appliedOffer, setAppliedOffer] = useState(null);
    const [offerError, setOfferError] = useState(null);

    // Persist cart to localStorage whenever it changes
    useEffect(() => {
        try {
            localStorage.setItem('shipkart_cart', JSON.stringify(cartItems));
        } catch (e) {
            console.warn('Failed to save cart to localStorage:', e);
        }
    }, [cartItems]);

    const addToCart = (product) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (productId) => {
        setCartItems(prev => prev.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, delta) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === productId) {
                return { ...item, quantity: Math.max(1, item.quantity + delta) };
            }
            return item;
        }));
    };

    const clearCart = () => {
        setCartItems([]);
        setAppliedOffer(null);
        setOfferError(null);
    };

    const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    const discountAmount = useMemo(() => {
        if (!appliedOffer) return 0;
        return calculateDiscount(appliedOffer, cartTotal);
    }, [appliedOffer, cartTotal]);

    const finalTotal = Math.max(0, cartTotal - discountAmount);

    const applyOffer = (code) => {
        setOfferError(null);
        const offer = getOfferByCode(code);
        if (!offer) {
            setOfferError('Invalid or expired coupon code.');
            setAppliedOffer(null);
            return false;
        }
        if (cartTotal < (offer.minOrder || 0)) {
            setOfferError(`Minimum order of ₹${(offer.minOrder || 0).toLocaleString()} required for this offer.`);
            setAppliedOffer(null);
            return false;
        }
        setAppliedOffer(offer);
        setOfferError(null);
        return true;
    };

    const removeOffer = () => {
        setAppliedOffer(null);
        setOfferError(null);
    };

    const value = {
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        appliedOffer,
        offerError,
        applyOffer,
        removeOffer,
        discountAmount,
        finalTotal
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
