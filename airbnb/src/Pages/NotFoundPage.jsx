import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      fontFamily: 'Poppins, sans-serif',
      textAlign: 'center',
      padding: '100px 20px',
      color: '#222',
    }}>
      <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🏠</div>
      <h1 style={{ fontSize: '3rem', color: '#FF385C', marginBottom: '10px' }}>404</h1>
      <h2 style={{ marginBottom: '15px' }}>Page Not Found</h2>
      <p style={{ color: '#717171', marginBottom: '30px', fontSize: '1.1rem' }}>
        Oops! The page you're looking for doesn't exist.
      </p>
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button
          onClick={() => navigate('/')}
          style={{
            backgroundColor: '#FF385C',
            color: '#fff',
            padding: '12px 25px',
            borderRadius: '8px',
            border: 'none',
            fontWeight: '600',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          Go Home
        </button>
        <button
          onClick={() => navigate('/listings')}
          style={{
            backgroundColor: '#fff',
            color: '#222',
            padding: '12px 25px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontWeight: '600',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          Browse Listings
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;