import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [listingCount, setListingCount] = useState(0);

  useEffect(() => {
    fetch('http://localhost:5000/listings')
      .then((res) => res.json())
      .then((data) => setListingCount(data.length));
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: '30px', color: '#222' }}>Dashboard</h1>

      {/* STATS CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>

        <div style={cardStyle}>
          <p style={{ color: '#717171', marginBottom: '5px' }}>Total Listings</p>
          <h2 style={{ fontSize: '2.5rem', color: '#FF385C', margin: 0 }}>{listingCount}</h2>
        </div>

        <div style={cardStyle}>
          <p style={{ color: '#717171', marginBottom: '5px' }}>Total Bookings</p>
          <h2 style={{ fontSize: '2.5rem', color: '#FF385C', margin: 0 }}>0</h2>
        </div>

        <div style={cardStyle}>
          <p style={{ color: '#717171', marginBottom: '5px' }}>Total Revenue</p>
          <h2 style={{ fontSize: '2.5rem', color: '#FF385C', margin: 0 }}>₦0</h2>
        </div>

      </div>

      {/* QUICK LINKS */}
      <div style={cardStyle}>
        <h3 style={{ marginBottom: '15px' }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '15px' }}>
          <a href="/admin/add-listing" style={btnStyle}>➕ Add New Listing</a>
          <a href="/admin/manage-listings" style={{ ...btnStyle, backgroundColor: '#222' }}>🏘 Manage Listings</a>
        </div>
      </div>

    </div>
  );
};

const cardStyle = {
  backgroundColor: '#fff',
  borderRadius: '12px',
  padding: '25px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
};

const btnStyle = {
  backgroundColor: '#FF385C',
  color: '#fff',
  padding: '10px 20px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontWeight: '600',
  fontSize: '0.9rem',
};

export default Dashboard;