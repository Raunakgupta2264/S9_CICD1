import { useEffect } from 'react';
import '../styles/OfferTermsModal.css';

const OfferTermsModal = ({ offer, onClose }) => {
    useEffect(() => {
        const handleEscape = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    if (!offer) return null;

    return (
        <div className="offer-terms-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="offer-terms-title">
            <div className="offer-terms-modal" onClick={(e) => e.stopPropagation()}>
                <div className="offer-terms-header">
                    <h2 id="offer-terms-title">Terms & Conditions – {offer.title}</h2>
                    <button type="button" className="offer-terms-close" onClick={onClose} aria-label="Close">
                        ×
                    </button>
                </div>
                <p className="offer-terms-desc">{offer.description}</p>
                <p className="offer-terms-code">Coupon: <strong>{offer.code}</strong></p>
                <h3 className="offer-terms-heading">Terms & Conditions</h3>
                <ul className="offer-terms-list">
                    {offer.terms.map((term, i) => (
                        <li key={i}>{term}</li>
                    ))}
                </ul>
                <button type="button" className="offer-terms-done" onClick={onClose}>
                    Done
                </button>
            </div>
        </div>
    );
};

export default OfferTermsModal;
