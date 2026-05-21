import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaWifi, FaUtensils, FaTshirt, FaSnowflake, FaDumbbell, FaSwimmingPool, FaParking, FaBolt, FaHeart } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './PGCard.css';

const amenityIcons = {
  WiFi: <FaWifi />,
  Food: <FaUtensils />,
  Laundry: <FaTshirt />,
  AC: <FaSnowflake />,
  Gym: <FaDumbbell />,
  Pool: <FaSwimmingPool />,
  Parking: <FaParking />,
  "Power Backup": <FaBolt />
};

const PGCard = ({ pg, onWishlistToggle }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('liveora_wishlist') || '[]');
    setIsWishlisted(wishlist.includes(pg.id));
  }, [pg.id]);

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    let wishlist = JSON.parse(localStorage.getItem('liveora_wishlist') || '[]');
    if (wishlist.includes(pg.id)) {
      wishlist = wishlist.filter(id => id !== pg.id);
      setIsWishlisted(false);
      toast.info(`${pg.name} removed from favorites`);
    } else {
      wishlist.push(pg.id);
      setIsWishlisted(false); // temporary toggle to force state reload
      setIsWishlisted(true);
      toast.success(`${pg.name} saved to favorites!`);
    }
    localStorage.setItem('liveora_wishlist', JSON.stringify(wishlist));
    
    if (onWishlistToggle) {
      onWishlistToggle(pg.id, !isWishlisted);
    }
  };

  return (
    <div className="pg-card">
      <div className="pg-card-image">
        <img src={pg.image} alt={pg.name} />
        <div className="pg-type-badge">{pg.type}</div>
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`} 
          onClick={toggleWishlist}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <FaHeart />
        </button>
      </div>
      <div className="pg-card-content">
        <div className="pg-header">
          <h3>{pg.name}</h3>
          <div className="pg-rating">⭐ {pg.rating}</div>
        </div>
        <p className="pg-location">{pg.location}</p>
        <div className="pg-amenities">
          {pg.amenities.slice(0, 4).map((amenity, index) => (
            <span key={index} className="amenity-badge" title={amenity}>
              {amenityIcons[amenity] || amenity}
            </span>
          ))}
          {pg.amenities.length > 4 && (
            <span className="amenity-badge count-badge" title={`${pg.amenities.length - 4} more amenities`}>
              +{pg.amenities.length - 4}
            </span>
          )}
        </div>
        <div className="pg-footer">
          <div className="pg-price">
            <span className="amount">₹{pg.price}</span> / month
          </div>
          <Link to={`/pg/${pg.id}`} className="btn-view">View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default PGCard;
