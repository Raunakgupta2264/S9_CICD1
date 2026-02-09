import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import StoryBackground from '../components/StoryBackground';
import '../styles/Founder.css';

const founder = {
    name: 'Raunak Gupta',
    role: 'Founder & CEO',
    image: '/raunak-gupta.jpg',
    imageAlt: 'Raunak Gupta, Founder of ShipKart',
    bio: "I started ShipKart with a simple belief: everyone deserves access to thoughtfully curated, premium products without the overwhelm. What began as a small idea—bringing together quality electronics, timeless accessories, and modern furniture in one trusted place—has grown into a brand built on integrity and care. We're not just selling products; we're building lasting relationships with people who value quality and authenticity.",
    quote: 'Quality is not an act, it is a habit.',
    ctaLabel: 'Shop Our Collection',
    ctaHref: '/shop',
};

const Founder = () => {
    useEffect(() => {
        const prev = document.title;
        document.title = 'Our Story | ShipKart — Meet the Founder';
        return () => { document.title = prev; };
    }, []);

    return (
        <>
            <StoryBackground />
            <article className="founder-page">
                <header className="founder-page__header">
                    <h1 className="founder-page__title">Our Story</h1>
                    <p className="founder-page__subtitle">The people behind ShipKart</p>
                </header>

                <section className="founder-page__content">
                    <div className="founder-page__media">
                        <img
                            src={founder.image}
                            alt={founder.imageAlt}
                            width={600}
                            height={600}
                            className="founder-page__image"
                            loading="eager"
                            fetchPriority="high"
                        />
                        <div className="founder-page__accent" aria-hidden="true" />
                    </div>
                    <div className="founder-page__text">
                        <span className="founder-page__role">{founder.role}</span>
                        <h2 className="founder-page__name">{founder.name}</h2>
                        <p className="founder-page__bio">{founder.bio}</p>
                        <blockquote className="founder-page__quote" cite="">
                            "{founder.quote}"
                        </blockquote>
                        <Link to={founder.ctaHref} className="founder-page__cta">
                            {founder.ctaLabel}
                        </Link>
                    </div>
                </section>
            </article>
        </>
    );
};

export default Founder;
