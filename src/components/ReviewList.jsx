import { FaStar, FaUserCircle } from 'react-icons/fa';
import { useReviews } from '../context/ReviewContext';

const ReviewList = ({ productId }) => {
    const { getReviews } = useReviews();
    const reviews = getReviews(productId);

    if (reviews.length === 0) {
        return <div className="no-reviews">No reviews yet. Be the first to review!</div>;
    }

    return (
        <div className="review-list">
            <h3>Customer Reviews ({reviews.length})</h3>
            {reviews.map((review) => (
                <div key={review.id} className="review-card">
                    <div className="review-header">
                        <div className="review-user">
                            <FaUserCircle className="user-icon" />
                            <span className="user-name">{review.userName}</span>
                        </div>
                        <span className="review-date">{review.date}</span>
                    </div>
                    <div className="review-rating">
                        {[...Array(5)].map((_, i) => (
                            <FaStar
                                key={i}
                                color={i < review.rating ? "#ffc107" : "#e4e5e9"}
                                size={16}
                            />
                        ))}
                    </div>
                    <p className="review-comment">{review.comment}</p>
                </div>
            ))}
        </div>
    );
};

export default ReviewList;
