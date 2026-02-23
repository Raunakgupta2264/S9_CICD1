import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaArrowLeft, FaCheckCircle, FaPaperPlane } from 'react-icons/fa';
import '../styles/ForgotPassword.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSubmitted(true);
        }, 1500);
    };

    if (isSubmitted) {
        return (
            <div className="forgot-password-container">
                <div className="forgot-password-card success">
                    <div className="success-icon">
                        <FaCheckCircle />
                    </div>
                    <h2>Check Your Email</h2>
                    <p>
                        We've sent a password reset link to <strong>{email}</strong>
                    </p>
                    <p className="hint-text">
                        Didn't receive the email? Check your spam folder or try again.
                    </p>
                    <div className="action-links">
                        <button
                            className="resend-btn"
                            onClick={() => setIsSubmitted(false)}
                        >
                            Try another email
                        </button>
                        <Link to="/" className="back-to-login">
                            <FaArrowLeft /> Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="forgot-password-container">
            <div className="forgot-password-card">
                <h1>Forgot Password?</h1>
                <p className="description">
                    No worries! Enter your email address and we'll send you a link to reset your password.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <FaEnvelope className="input-icon" />
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="submit-btn"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span className="loading-dots">Sending...</span>
                        ) : (
                            <>
                                <FaPaperPlane /> Send Reset Link
                            </>
                        )}
                    </button>
                </form>

                <Link to="/login" className="back-to-login">
                    <FaArrowLeft /> Back to Login
                </Link>
            </div>
        </div>
    );
};

export default ForgotPassword;
