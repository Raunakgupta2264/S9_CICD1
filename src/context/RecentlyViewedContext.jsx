import { createContext, useContext, useState, useEffect } from 'react';

const RecentlyViewedContext = createContext();

export const useRecentlyViewed = () => useContext(RecentlyViewedContext);

const MAX_ITEMS = 10;
const STORAGE_KEY = 'shipkart_recently_viewed';

export const RecentlyViewedProvider = ({ children }) => {
    const [recentlyViewed, setRecentlyViewed] = useState(() => {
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
            localStorage.setItem(STORAGE_KEY, JSON.stringify(recentlyViewed));
        } catch (e) {
            console.warn('Failed to save recently viewed:', e);
        }
    }, [recentlyViewed]);

    // Add a product to recently viewed
    const addToRecentlyViewed = (product) => {
        if (!product || !product.id) return;

        setRecentlyViewed(prev => {
            // Remove if already exists
            const filtered = prev.filter(p => p.id !== product.id);
            // Add to beginning
            const updated = [
                {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.images?.[0] || product.image,
                    category: product.category,
                    rating: product.rating,
                    viewedAt: Date.now()
                },
                ...filtered
            ];
            // Keep only MAX_ITEMS
            return updated.slice(0, MAX_ITEMS);
        });
    };

    // Clear all recently viewed
    const clearRecentlyViewed = () => {
        setRecentlyViewed([]);
    };

    const value = {
        recentlyViewed,
        addToRecentlyViewed,
        clearRecentlyViewed
    };

    return (
        <RecentlyViewedContext.Provider value={value}>
            {children}
        </RecentlyViewedContext.Provider>
    );
};
