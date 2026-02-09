import { createContext, useState, useContext, useCallback, useEffect } from 'react';

const WISHLIST_STORAGE_KEY = 'shipkart_wishlist';

const WishlistContext = createContext();

export const useWishlist = () => {
    const ctx = useContext(WishlistContext);
    if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
    return ctx;
};

const loadWishlistFromStorage = () => {
    try {
        const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const saveWishlistToStorage = (ids) => {
    try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    } catch (_) {}
};

export const WishlistProvider = ({ children }) => {
    const [wishlistIds, setWishlistIds] = useState(loadWishlistFromStorage);

    useEffect(() => {
        saveWishlistToStorage(wishlistIds);
    }, [wishlistIds]);

    const addToWishlist = useCallback((productId) => {
        setWishlistIds((prev) =>
            prev.includes(productId) ? prev : [...prev, productId]
        );
    }, []);

    const removeFromWishlist = useCallback((productId) => {
        setWishlistIds((prev) => prev.filter((id) => id !== productId));
    }, []);

    const toggleWishlist = useCallback((productId) => {
        setWishlistIds((prev) =>
            prev.includes(productId)
                ? prev.filter((id) => id !== productId)
                : [...prev, productId]
        );
    }, []);

    const isInWishlist = useCallback(
        (productId) => wishlistIds.includes(productId),
        [wishlistIds]
    );

    const wishlistCount = wishlistIds.length;

    const value = {
        wishlistIds,
        wishlistCount,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist
    };

    return (
        <WishlistContext.Provider value={value}>
            {children}
        </WishlistContext.Provider>
    );
};
