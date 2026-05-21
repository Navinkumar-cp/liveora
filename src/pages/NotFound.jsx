import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '4rem', color: 'var(--orange)', marginBottom: '1rem' }}>404</h1>
      <h2 style={{ color: 'var(--dark-brown)', marginBottom: '2rem' }}>Page Not Found</h2>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  );
};

export default NotFound;
