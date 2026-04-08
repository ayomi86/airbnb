import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 40px',
      borderBottom: '1px solid #ebebeb',
      backgroundColor: '#fff',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    }}>
      <Link to="/" style={{
        color: '#FF385C',
        fontWeight: 'bold',
        fontSize: '1.5rem',
        textDecoration: 'none',
      }}>
        🏠 DgreatHomes
      </Link>

      <div style={{ display: 'flex', gap: '25px' }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/listings" style={linkStyle}>Listings</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
        <Link to="/admin/dashboard" style={linkStyle}>Admin</Link>
      </div>
    </nav>
  );
};

const linkStyle = {
  textDecoration: 'none',
  color: '#222',
  fontWeight: '500',
  fontSize: '0.95rem',
};

export default Navbar;