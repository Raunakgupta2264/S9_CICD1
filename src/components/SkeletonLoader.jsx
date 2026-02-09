import '../styles/Animations.css';

const SkeletonProductCard = () => {
    return (
        <div className="skeleton-product-card">
            <div className="skeleton-product-card__image skeleton"></div>
            <div className="skeleton-product-card__info">
                <div className="skeleton-product-card__category skeleton"></div>
                <div className="skeleton-product-card__title skeleton"></div>
                <div className="skeleton-product-card__rating skeleton"></div>
                <div className="skeleton-product-card__footer">
                    <div className="skeleton-product-card__price skeleton"></div>
                    <div className="skeleton-product-card__btn skeleton"></div>
                </div>
            </div>
        </div>
    );
};

const SkeletonGrid = ({ count = 8 }) => {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <SkeletonProductCard key={i} />
            ))}
        </>
    );
};

export { SkeletonProductCard, SkeletonGrid };
export default SkeletonProductCard;
