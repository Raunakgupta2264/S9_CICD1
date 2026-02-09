import { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useReviews } from '../context/ReviewContext';
import { useToast } from '../context/ToastContext';
import '../styles/ProductDetails.css'; // Reusing for now

const ReviewForm = ({ productId }) => {
    const { user } = useAuth();
    const { addReview } = useReviews();
    const { addToast } = useToast();

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [comment, setComment] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!user) {
            addToast('Please login to leave a review', 'error');
            return;
        }
        if (rating === 0) {
            addToast('Please select a rating', 'warning');
            return;
        }

        const newReview = {
            id: Date.now(),
            userId: user.email, // Using email as ID for simplicity
            userName: user.name || user.email.split('@')[0],
            rating,
            comment,
            date: new Date().toLocaleDateString()
        };

        addReview(productId, newReview);
        addToast('Review submitted successfully!');
        setRating(0);
        setComment('');
    };

    return (
        <form className="review-form" onSubmit={handleSubmit}>
            <h3>Write a Review</h3>
            <div className="star-rating">
                {[...Array(5)].map((star, index) => {
                    const ratingValue = index + 1;
                    return (
                        <label key={index}>
                            <input
                                type="radio"
                                name="rating"
                                value={ratingValue}
                                onClick={() => setRating(ratingValue)}
                            />
                            <FaStar
                                className="star"
                                color={ratingValue <= (hover || rating) ? "#ffc107" : "#e4e5e9"}
                                size={25}
                                onMouseEnter={() => setHover(ratingValue)}
                                onMouseLeave={() => setHover(0)}
                            />
                        </label>
                    );
                })}
            </div>
            <textarea
                placeholder="What did you like or dislike?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                rows="4"
            />
            <button type="submit" className="submit-review-btn">
                Submit Review
            </button>
        </form>
    );
};

export default ReviewForm;
