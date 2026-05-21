import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dummyPGs } from '../data/dummyPGs';
import { 
  FaWifi, FaUtensils, FaTshirt, FaSnowflake, FaDumbbell, 
  FaSwimmingPool, FaParking, FaBolt, FaMapMarkerAlt, FaStar, 
  FaHeart, FaRegHeart, FaCalendarAlt, FaClock, FaCheckCircle, FaUserCircle 
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import './PGDetails.css';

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

const defaultReviews = [
  { id: 1, name: "Aarav Mehta", rating: 5, comment: "Absolutely loved my stay here! The food is incredibly hygienic and tastes like home. Wi-Fi speeds are blazing fast, making work from home so smooth.", date: "May 12, 2026" },
  { id: 2, name: "Sneha Reddy", rating: 4, comment: "Very clean rooms and highly secure environment. The caretakers are extremely polite and quick to resolve any issues. Highly recommended!", date: "May 18, 2026" }
];

const PGDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pg = dummyPGs.find(p => p.id === id);

  if (!pg) {
    return (
      <div className="not-found-msg" style={{ padding: '5rem', textAlignment: 'center' }}>
        <h2>Property Not Found</h2>
        <button className="btn-back" onClick={() => navigate('/explore')}>Go to Explore</button>
      </div>
    );
  }

  // Wishlist state
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Scheduler widget states
  const [activeTab, setActiveTab] = useState('book'); // 'book' or 'visit'
  const [roomSharing, setRoomSharing] = useState('Double Sharing');
  const [duration, setDuration] = useState('6 Months');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('10:00 AM - 12:00 PM');

  // Reviews states
  const [reviews, setReviews] = useState([]);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  useEffect(() => {
    // Sync wishlist status
    const wishlist = JSON.parse(localStorage.getItem('liveora_wishlist') || '[]');
    setIsWishlisted(wishlist.includes(pg.id));

    // Sync reviews
    const storedReviews = localStorage.getItem(`liveora_reviews_${pg.id}`);
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews));
    } else {
      localStorage.setItem(`liveora_reviews_${pg.id}`, JSON.stringify(defaultReviews));
      setReviews(defaultReviews);
    }
  }, [pg.id]);

  const toggleWishlist = () => {
    let wishlist = JSON.parse(localStorage.getItem('liveora_wishlist') || '[]');
    if (wishlist.includes(pg.id)) {
      wishlist = wishlist.filter(item => item !== pg.id);
      setIsWishlisted(false);
      toast.info('Removed from favorites');
    } else {
      wishlist.push(pg.id);
      setIsWishlisted(true);
      toast.success('Saved to favorites!');
    }
    localStorage.setItem('liveora_wishlist', JSON.stringify(wishlist));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const bookings = JSON.parse(localStorage.getItem('liveora_bookings') || '[]');
    
    if (activeTab === 'book') {
      const newBooking = {
        bookingId: `BK-${Date.now()}`,
        pgId: pg.id,
        pgName: pg.name,
        image: pg.image,
        location: pg.location,
        type: activeTab, // 'book'
        sharing: roomSharing,
        duration: duration,
        price: pg.price,
        status: 'Confirmed',
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
      };
      
      bookings.push(newBooking);
      localStorage.setItem('liveora_bookings', JSON.stringify(bookings));
      toast.success(`Booking confirmed for ${pg.name}! Details saved in your Dashboard.`);
    } else {
      if (!visitDate) {
        return toast.error('Please select a date for your visit');
      }
      const newVisit = {
        bookingId: `VT-${Date.now()}`,
        pgId: pg.id,
        pgName: pg.name,
        image: pg.image,
        location: pg.location,
        type: activeTab, // 'visit'
        visitDate: visitDate,
        visitTime: visitTime,
        status: 'Scheduled',
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
      };
      
      bookings.push(newVisit);
      localStorage.setItem('liveora_bookings', JSON.stringify(bookings));
      toast.success(`Visit scheduled for ${pg.name} on ${visitDate}!`);
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReviewComment.trim()) {
      return toast.error('Please enter a review comment');
    }

    const newReview = {
      id: Date.now(),
      name: "You",
      rating: parseInt(newReviewRating),
      comment: newReviewComment,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`liveora_reviews_${pg.id}`, JSON.stringify(updatedReviews));
    setNewReviewComment('');
    setNewReviewRating(5);
    toast.success('Review submitted successfully!');
  };

  return (
    <div className="pg-details-page">
      <button className="btn-back" onClick={() => navigate(-1)}>← Back to properties</button>
      
      <div className="pg-details-grid">
        {/* Left Column: Image and Reviews */}
        <div className="details-left-col">
          <div className="pg-details-image-wrapper">
            <img src={pg.image} alt={pg.name} className="pg-large-image" />
            <div className="pg-badge-type">{pg.type}</div>
            <button 
              className={`details-wishlist-btn ${isWishlisted ? 'active' : ''}`}
              onClick={toggleWishlist}
              title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              {isWishlisted ? <FaHeart /> : <FaRegHeart />}
            </button>
          </div>

          {/* Customer Reviews Section */}
          <div className="reviews-section">
            <h2>Customer Reviews & Ratings</h2>
            
            {/* Review form */}
            <form onSubmit={handleReviewSubmit} className="add-review-form">
              <h3>Write a Review</h3>
              <div className="rating-select-group">
                <label>Rating:</label>
                <div className="star-rating-select">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      className={star <= newReviewRating ? "star active" : "star"}
                      onClick={() => setNewReviewRating(star)}
                    >
                      <FaStar />
                    </button>
                  ))}
                </div>
              </div>
              <div className="comment-input-group">
                <textarea
                  placeholder="Share your experience staying at this PG accommodation..."
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  rows="3"
                  required
                />
              </div>
              <button type="submit" className="btn-review-submit">Submit Review</button>
            </form>

            {/* List of reviews */}
            <div className="reviews-list">
              {reviews.length > 0 ? (
                reviews.map(review => (
                  <div key={review.id} className="review-item">
                    <div className="review-header">
                      <div className="reviewer-info">
                        <FaUserCircle className="user-icon" />
                        <div>
                          <span className="reviewer-name">{review.name}</span>
                          <span className="review-date">{review.date}</span>
                        </div>
                      </div>
                      <div className="review-rating">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <FaStar 
                            key={i} 
                            color={i < review.rating ? "#FFB800" : "#EAEAEA"} 
                            fontSize="0.9rem"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="review-text">{review.comment}</p>
                  </div>
                ))
              ) : (
                <p>No reviews yet. Be the first to share your thoughts!</p>
              )}
            </div>
          </div>
        </div>
        
        {/* Right Column: PG Info and Booking Panel */}
        <div className="details-right-col">
          <div className="pg-details-card">
            <div className="pg-details-header">
              <h1>{pg.name}</h1>
              <div className="pg-details-rating">
                <FaStar color="#FFB800" /> <span>{pg.rating}</span>
              </div>
            </div>
            
            <div className="pg-details-location">
              <FaMapMarkerAlt /> <span>{pg.location}</span>
            </div>

            <div className="pg-details-price">
              <span className="price-amount">₹{pg.price}</span> <span className="price-period">/ month</span>
            </div>

            <div className="pg-details-section">
              <h3>Amenities Included</h3>
              <div className="pg-details-amenities">
                {pg.amenities.map((amenity, index) => (
                  <div key={index} className="amenity-item">
                    <span className="amenity-icon">{amenityIcons[amenity] || <FaCheckCircle />}</span>
                    <span className="amenity-name">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pg-details-section">
              <h3>Description</h3>
              <p className="pg-description">{pg.description}</p>
            </div>
          </div>

          {/* Booking / Scheduling widget */}
          <div className="booking-widget-card">
            <div className="widget-tabs">
              <button 
                type="button" 
                className={`tab-btn ${activeTab === 'book' ? 'active' : ''}`}
                onClick={() => setActiveTab('book')}
              >
                Instant Booking
              </button>
              <button 
                type="button" 
                className={`tab-btn ${activeTab === 'visit' ? 'active' : ''}`}
                onClick={() => setActiveTab('visit')}
              >
                Schedule Visit
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="widget-form">
              {activeTab === 'book' ? (
                <>
                  <div className="form-group-widget">
                    <label>Select Room Type</label>
                    <select value={roomSharing} onChange={(e) => setRoomSharing(e.target.value)}>
                      <option value="Single Sharing">Single Sharing Room (+₹3,000/mo)</option>
                      <option value="Double Sharing">Double Sharing Room (Standard Price)</option>
                      <option value="Triple Sharing">Triple Sharing Room (-₹1,500/mo)</option>
                    </select>
                  </div>
                  <div className="form-group-widget">
                    <label>Minimum Duration Stay</label>
                    <select value={duration} onChange={(e) => setDuration(e.target.value)}>
                      <option value="3 Months">3 Months Stay</option>
                      <option value="6 Months">6 Months Stay (Standard)</option>
                      <option value="12 Months">12 Months Stay (5% Discount)</option>
                    </select>
                  </div>
                  <div className="booking-summary-box">
                    <div className="summary-row">
                      <span>Standard Rate</span>
                      <span>₹{pg.price}/mo</span>
                    </div>
                    <div className="summary-row">
                      <span>Room Choice Adjustment</span>
                      <span>
                        {roomSharing === 'Single Sharing' ? '+₹3,000' : roomSharing === 'Triple Sharing' ? '-₹1,500' : '₹0'}
                      </span>
                    </div>
                    <hr />
                    <div className="summary-row total-row">
                      <span>Estimated Total</span>
                      <span>
                        ₹{pg.price + (roomSharing === 'Single Sharing' ? 3000 : roomSharing === 'Triple Sharing' ? -1500 : 0)}/mo
                      </span>
                    </div>
                  </div>
                  <button type="submit" className="btn-widget-action">Reserve Booking</button>
                </>
              ) : (
                <>
                  <div className="form-group-widget">
                    <label><FaCalendarAlt /> Preferred Visit Date</label>
                    <input 
                      type="date" 
                      required 
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div className="form-group-widget">
                    <label><FaClock /> Preferred Time Slot</label>
                    <select value={visitTime} onChange={(e) => setVisitTime(e.target.value)}>
                      <option value="10:00 AM - 12:00 PM">Morning (10:00 AM - 12:00 PM)</option>
                      <option value="12:00 PM - 02:00 PM">Noon (12:00 PM - 02:00 PM)</option>
                      <option value="02:00 PM - 04:00 PM">Afternoon (02:00 PM - 04:00 PM)</option>
                      <option value="04:00 PM - 06:00 PM">Evening (04:00 PM - 06:00 PM)</option>
                    </select>
                  </div>
                  <p className="visit-notice-text">
                    * A dedicated Liveora representative will meet you at the property coordinates on your chosen slot to show you the rooms.
                  </p>
                  <button type="submit" className="btn-widget-action btn-secondary-widget">Schedule Site Visit</button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PGDetails;
