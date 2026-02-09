import { useState } from 'react';
import { FaStar, FaRegStar, FaStarHalfAlt } from 'react-icons/fa';
import { useReviews } from '../context/ReviewContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import '../styles/Reviews.css';

/**
 * Modern Product Reviews Section
 * Features: Rating summary, review cards with avatars, styled form
 */
const ReviewSection = ({ productId, productRating = 0 }) => {
    const { getReviews, addReview, getAverageRating } = useReviews();
    const { user } = useAuth();
    const { addToast } = useToast();

    const reviews = getReviews(productId);
    const avgRating = parseFloat(getAverageRating(productId)) || productRating;
    const totalReviews = reviews.length;

    // Form state
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [comment, setComment] = useState('');
    const [title, setTitle] = useState('');

    // Calculate rating distribution
    const getRatingDistribution = () => {
        const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        reviews.forEach(r => {
            if (distribution[r.rating] !== undefined) {
                distribution[r.rating]++;
            }
        });
        return distribution;
    };

    const ratingDist = getRatingDistribution();

    // Generate avatar initials
    const getInitials = (name) => {
        if (!name) return '?';
        const parts = name.split(' ');
        if (parts.length >= 2) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };

    // Generate avatar color based on name
    const getAvatarColor = (name) => {
        const colors = [
            '#6366f1', '#8b5cf6', '#ec4899', '#ef4444', '#f59e0b',
            '#10b981', '#06b6d4', '#3b82f6', '#84cc16', '#f97316'
        ];
        const index = name ? name.charCodeAt(0) % colors.length : 0;
        return colors[index];
    };

    // Render star rating
    const renderStars = (rating, size = 16) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalf = rating % 1 >= 0.5;

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(<FaStar key={i} size={size} className="star-filled" />);
            } else if (i === fullStars && hasHalf) {
                stars.push(<FaStarHalfAlt key={i} size={size} className="star-filled" />);
            } else {
                stars.push(<FaRegStar key={i} size={size} className="star-empty" />);
            }
        }
        return stars;
    };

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
            userId: user.email,
            userName: user.name || user.email.split('@')[0],
            rating,
            title: title.trim(),
            comment: comment.trim(),
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            })
        };

        addReview(productId, newReview);
        addToast('Review submitted successfully!');
        setRating(0);
        setComment('');
        setTitle('');
    };

    return (
        <section className="reviews-section">
            <h2 className="reviews-title">Customer Reviews</h2>

            <div className="reviews-layout">
                {/* Rating Summary Card */}
                <div className="reviews-summary">
                    <div className="summary-rating">
                        <span className="summary-number">{avgRating || '0.0'}</span>
                        <div className="summary-stars">
                            {renderStars(avgRating, 20)}
                        </div>
                        <span className="summary-count">
                            Based on {totalReviews} review{totalReviews !== 1 ? 's' : ''}
                        </span>
                    </div>

                    {/* Rating Distribution Bars */}
                    <div className="rating-bars">
                        {[5, 4, 3, 2, 1].map(star => {
                            const count = ratingDist[star];
                            const percent = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                            return (
                                <div key={star} className="rating-bar-row">
                                    <span className="bar-label">{star} ★</span>
                                    <div className="bar-track">
                                        <div
                                            className="bar-fill"
                                            style={{ width: `${percent}%` }}
                                        />
                                    </div>
                                    <span className="bar-count">{count}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Reviews List */}
                <div className="reviews-list">
                    {reviews.length === 0 ? (
                        <div className="reviews-empty">
                            <span className="empty-icon">💬</span>
                            <p>No reviews yet</p>
                            <span className="empty-hint">Be the first to share your thoughts!</span>
                        </div>
                    ) : (
                        reviews.map(review => (
                            <article key={review.id} className="review-card">
                                <div className="review-header">
                                    <div
                                        className="review-avatar"
                                        style={{ backgroundColor: getAvatarColor(review.userName) }}
                                    >
                                        {getInitials(review.userName)}
                                    </div>
                                    <div className="review-meta">
                                        <span className="review-author">{review.userName}</span>
                                        <div className="review-stars">
                                            {renderStars(review.rating, 14)}
                                        </div>
                                    </div>
                                    <time className="review-date">{review.date}</time>
                                </div>
                                {review.title && (
                                    <h4 className="review-title">{review.title}</h4>
                                )}
                                <p className="review-text">{review.comment}</p>
                            </article>
                        ))
                    )}
                </div>
            </div>

            {/* Write Review Form */}
            <div className="review-form-container">
                <h3 className="form-title">Write a Review</h3>
                <form className="review-form" onSubmit={handleSubmit}>
                    <div className="form-rating">
                        <label>Your Rating</label>
                        <div className="star-input">
                            {[1, 2, 3, 4, 5].map(star => (
                                <button
                                    key={star}
                                    type="button"
                                    className="star-btn"
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                    aria-label={`Rate ${star} stars`}
                                >
                                    <FaStar
                                        size={28}
                                        className={star <= (hover || rating) ? 'star-active' : 'star-inactive'}
                                    />
                                </button>
                            ))}
                            {rating > 0 && (
                                <span className="rating-text">
                                    {rating === 5 ? 'Excellent!' :
                                        rating === 4 ? 'Very Good' :
                                            rating === 3 ? 'Good' :
                                                rating === 2 ? 'Fair' : 'Poor'}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="review-title">Review Title (Optional)</label>
                        <input
                            id="review-title"
                            type="text"
                            placeholder="Summarize your experience"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            maxLength={100}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="review-comment">Your Review</label>
                        <textarea
                            id="review-comment"
                            placeholder="What did you like or dislike? How was your experience?"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                            rows={4}
                        />
                    </div>

                    <button type="submit" className="submit-btn">
                        Submit Review
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ReviewSection;
