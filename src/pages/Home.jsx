import React from 'react';
import { Link } from 'react-router-dom';
import { dummyPGs } from '../data/dummyPGs';
import PGCard from '../components/pg/PGCard';
import './Home.css';

const Home = () => {
  const featuredPGs = dummyPGs.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Perfect Home Away From Home</h1>
          <p>Premium PG accommodations with modern amenities, verified listings, and hassle-free booking.</p>
          <div className="hero-actions">
            <Link to="/explore" className="btn-primary">Explore PGs</Link>
            <Link to="/signup" className="btn-secondary">Join Liveora</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80" alt="Modern PG Room" />
        </div>
      </section>

      {/* Featured PGs Section */}
      <section className="featured-pgs">
        <h2 className="section-title">Featured Properties</h2>
        <div className="pg-grid">
          {featuredPGs.map(pg => (
            <PGCard key={pg.id} pg={pg} />
          ))}
        </div>
        <div className="view-all-container">
          <Link to="/explore" className="btn-outline">View All Properties</Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features">
        <h2 className="section-title">Why Choose Liveora?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Premium Quality</h3>
            <p>Handpicked properties ensuring top-notch comfort and modern amenities.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Verified Listings</h3>
            <p>100% verified owners and properties for your safety and peace of mind.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Easy Booking</h3>
            <p>Seamless online booking process with transparent pricing and terms.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
