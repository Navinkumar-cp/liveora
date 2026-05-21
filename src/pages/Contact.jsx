import React from 'react';
import { toast } from 'react-toastify';
import './Auth.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Your message has been sent successfully!');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Contact Us</h2>
        <p>We'd love to hear from you</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea required rows="4" style={{
              padding: '1rem',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontFamily: 'inherit'
            }}></textarea>
          </div>
          <button type="submit" className="btn-auth">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
