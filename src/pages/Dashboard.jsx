import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dummyPGs } from '../data/dummyPGs';
import PGCard from '../components/pg/PGCard';
import { FaBookmark, FaHeart, FaChartBar, FaCalendarCheck, FaClock, FaMoneyBillWave, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './Dashboard.css';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [wishlistPGs, setWishlistPGs] = useState([]);

  const loadData = () => {
    // Load bookings
    const savedBookings = JSON.parse(localStorage.getItem('liveora_bookings') || '[]');
    setBookings(savedBookings);

    // Load wishlist
    const wishlistIds = JSON.parse(localStorage.getItem('liveora_wishlist') || '[]');
    const filteredWishlist = dummyPGs.filter(pg => wishlistIds.includes(pg.id));
    setWishlistPGs(filteredWishlist);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCancelBooking = (bookingId, pgName, type) => {
    const confirmation = window.confirm(`Are you sure you want to cancel this ${type === 'book' ? 'booking' : 'visit'} for ${pgName}?`);
    if (!confirmation) return;

    let savedBookings = JSON.parse(localStorage.getItem('liveora_bookings') || '[]');
    savedBookings = savedBookings.filter(b => b.bookingId !== bookingId);
    localStorage.setItem('liveora_bookings', JSON.stringify(savedBookings));
    setBookings(savedBookings);
    toast.info(`${type === 'book' ? 'Booking' : 'Scheduled visit'} cancelled successfully.`);
  };

  const handleWishlistToggle = (pgId, isFav) => {
    // If we're toggling inside the wishlist tab, we want to immediately filter it out!
    if (!isFav) {
      setWishlistPGs(prev => prev.filter(pg => pg.id !== pgId));
    } else {
      // Reload from storage just in case
      const wishlistIds = JSON.parse(localStorage.getItem('liveora_wishlist') || '[]');
      const filteredWishlist = dummyPGs.filter(pg => wishlistIds.includes(pg.id));
      setWishlistPGs(filteredWishlist);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="user-profile-summary">
          <div className="user-avatar">
            {currentUser?.email ? currentUser.email.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h1>Welcome Back, {currentUser?.email.split('@')[0]}!</h1>
            <p>Email: {currentUser?.email} | Status: Verified Resident</p>
          </div>
        </div>
      </div>

      <div className="dashboard-nav-tabs">
        <button 
          className={`dash-tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          <FaCalendarCheck /> Bookings & Visits
        </button>
        <button 
          className={`dash-tab-btn ${activeTab === 'wishlist' ? 'active' : ''}`}
          onClick={() => setActiveTab('wishlist')}
        >
          <FaHeart /> My Wishlist ({wishlistPGs.length})
        </button>
        <button 
          className={`dash-tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          <FaChartBar /> Stats Overview
        </button>
      </div>

      <div className="dashboard-tab-content">
        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="dashboard-section animate-fade">
            <h2>Your Active Bookings & Scheduled Visits</h2>
            {bookings.length > 0 ? (
              <div className="bookings-list-container">
                {bookings.map(booking => (
                  <div key={booking.bookingId} className="booking-item-card">
                    <img src={booking.image} alt={booking.pgName} className="booking-thumbnail" />
                    <div className="booking-item-details">
                      <div className="booking-item-header">
                        <h3>{booking.pgName}</h3>
                        <span className={`booking-type-badge ${booking.type}`}>
                          {booking.type === 'book' ? 'Booking' : 'Visit Scheduled'}
                        </span>
                      </div>
                      <p className="booking-loc"><FaBookmark /> {booking.location}</p>
                      
                      <div className="booking-meta-grid">
                        {booking.type === 'book' ? (
                          <>
                            <div><strong>Room Sharing:</strong> {booking.sharing}</div>
                            <div><strong>Minimum Stay:</strong> {booking.duration}</div>
                            <div><strong>Monthly Price:</strong> ₹{booking.price}/mo</div>
                            <div><strong>Transaction Date:</strong> {booking.date}</div>
                          </>
                        ) : (
                          <>
                            <div><strong>Preferred Date:</strong> {booking.visitDate}</div>
                            <div><strong>Preferred Time Slot:</strong> {booking.visitTime}</div>
                            <div><strong>Status:</strong> Awaiting Rep</div>
                            <div><strong>Created On:</strong> {booking.date}</div>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="booking-item-actions">
                      <span className={`booking-status-badge ${booking.status.toLowerCase()}`}>
                        {booking.status}
                      </span>
                      <button 
                        className="btn-cancel-booking"
                        onClick={() => handleCancelBooking(booking.bookingId, booking.pgName, booking.type)}
                      >
                        <FaTrash /> Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No active bookings or scheduled visits found.</p>
                <p>Browse our verified properties to book room slots or schedule physical visits.</p>
              </div>
            )}
          </div>
        )}

        {/* Wishlist Tab */}
        {activeTab === 'wishlist' && (
          <div className="dashboard-section animate-fade">
            <h2>Saved Favorites</h2>
            {wishlistPGs.length > 0 ? (
              <div className="pg-grid">
                {wishlistPGs.map(pg => (
                  <PGCard 
                    key={pg.id} 
                    pg={pg} 
                    onWishlistToggle={handleWishlistToggle}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>Your wishlist is currently empty.</p>
                <p>Click the heart icon on accommodation cards to save them to your profile.</p>
              </div>
            )}
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <div className="dashboard-section animate-fade">
            <h2>Platform Summary</h2>
            <div className="admin-stats">
              <div className="stat-card">
                <h3>Active Bookings</h3>
                <p className="stat-value">{bookings.filter(b => b.type === 'book').length}</p>
                <span className="stat-label">Confirmed Slots</span>
              </div>
              <div className="stat-card">
                <h3>Scheduled Visits</h3>
                <p className="stat-value">{bookings.filter(b => b.type === 'visit').length}</p>
                <span className="stat-label">Site Tours</span>
              </div>
              <div className="stat-card">
                <h3>Saved Accommodations</h3>
                <p className="stat-value">{wishlistPGs.length}</p>
                <span className="stat-label) ">Wishlisted</span>
              </div>
            </div>
            
            <div className="stats-interactive-features">
              <div className="billing-summary-panel">
                <h3>Estimated Monthly Expenditure</h3>
                <div className="billing-calculations">
                  <div className="calc-row">
                    <span>Active Room Rents</span>
                    <span>
                      ₹{bookings
                        .filter(b => b.type === 'book')
                        .reduce((total, b) => total + b.price, 0)
                        .toLocaleString()}
                    </span>
                  </div>
                  <div className="calc-row">
                    <span>Caretaking & Security Fees</span>
                    <span>₹0 (Included)</span>
                  </div>
                  <div className="calc-row">
                    <span>Amenities Utilities Charge</span>
                    <span>₹0 (Included)</span>
                  </div>
                  <hr />
                  <div className="calc-row grand-total">
                    <span>Total Billing Cost</span>
                    <span>
                      ₹{bookings
                        .filter(b => b.type === 'book')
                        .reduce((total, b) => total + b.price, 0)
                        .toLocaleString()}/mo
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
