import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import '../styles/Home.css';

const Wishlist = () => {
    const { wishlistIds } = useWishlist();
    const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

    if (wishlistProducts.length === 0) {
        return (
            <div className="home-container">
                <main className="products-grid" style={{ minHeight: '50vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem', color: 'var(--text-color)' }}>Your wishlist is empty</h2>
                    <p style={{ color: '#64748b' }}>Save items you love by clicking the heart on product cards.</p>
                    <Link to="/" style={{ color: 'var(--secondary-color)', fontWeight: 600 }}>Shop now</Link>
                </main>
            </div>
        );
    }

    return (
        <div className="home-container">
            <header className="hero-section" style={{ padding: '2rem 1rem' }}>
                <div className="hero-content">
                    <h1>Your Wishlist</h1>
                    <p>{wishlistProducts.length} item{wishlistProducts.length !== 1 ? 's' : ''} saved</p>
                </div>
            </header>
            <main className="products-grid">
                {wishlistProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </main>
        </div>
    );
};

export default Wishlist;
