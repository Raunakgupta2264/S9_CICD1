import { createContext, useContext, useState, useEffect } from 'react';

const ReviewContext = createContext();

export const useReviews = () => useContext(ReviewContext);

export const ReviewProvider = ({ children }) => {
    const [reviews, setReviews] = useState(() => {
        const savedReviews = localStorage.getItem('reviews');
        return savedReviews ? JSON.parse(savedReviews) : {};
    });

    useEffect(() => {
        localStorage.setItem('reviews', JSON.stringify(reviews));
    }, [reviews]);

    const addReview = (productId, review) => {
        setReviews((prev) => {
            const productReviews = prev[productId] || [];
            return {
                ...prev,
                [productId]: [review, ...productReviews],
            };
        });
    };

    const getReviews = (productId) => {
        return reviews[productId] || [];
    };

    // Calculate average rating for a product
    const getAverageRating = (productId) => {
        const productReviews = reviews[productId];
        if (!productReviews || productReviews.length === 0) return 0;

        const total = productReviews.reduce((sum, review) => sum + review.rating, 0);
        return (total / productReviews.length).toFixed(1);
    };

    const value = {
        reviews,
        addReview,
        getReviews,
        getAverageRating
    };

    return (
        <ReviewContext.Provider value={value}>
            {children}
        </ReviewContext.Provider>
    );
};
