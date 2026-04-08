import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ListingsPage = () => {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/listings')
      .then((res) => res.json())
      .then((data) => setListings(data));
  }, []);

  const filteredListings = listings.filter((listing) => {
    const matchesSearch =
      listing.title.toLowerCase().includes(search.toLowerCase()) ||
      listing.location.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || listing.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ fontFamily: 'Poppins, sans-serif', color: '#222', padding: '40px' }}>

      {/* PAGE HEADER */}
      <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>All Listings</h1>
      <p style={{ color: '#717171', marginBottom: '30px' }}>
        {filteredListings.length} listing{filteredListings.length !== 1 ? 's' : ''} available
      </p>

      {/* SEARCH & FILTER BAR */}
      <div style={{
        display: 'flex',
        gap: '15px',
        marginBottom: '40px',
        flexWrap: 'wrap',
      }}>
        <input
          type="text"
          placeholder="🔍 Search by title or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: '12px 15px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontSize: '0.95rem',
            width: '300px',
            outline: 'none',
          }}
        />

        {/* FILTER BUTTONS */}
        {['All', 'Apartment', 'Villa', 'Studio'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              padding: '12px 20px',
              borderRadius: '8px',
              border: '1px solid #ddd',
              backgroundColor: filter === type ? '#FF385C' : '#fff',
              color: filter === type ? '#fff' : '#222',
              fontWeight: '500',
              cursor: 'pointer',
              fontSize: '0.9rem',
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* LISTINGS GRID */}
      {filteredListings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', color: '#717171' }}>
          <h3>No listings found</h3>
          <p>Try a different search or filter</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '25px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          {filteredListings.map((listing) => (
            <div
              key={listing.id}
              onClick={() => navigate(`/listings/${listing.id}`)}
              style={{
                backgroundColor: '#fff',
                borderRadius: '12px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img
                src={listing.imageUrl}
                alt={listing.title}
                style={{ width: '100%', height: '220px', objectFit: 'cover' }}
              />
              <div style={{ padding: '15px' }}>

                {/* TYPE BADGE */}
                <span style={{
                  backgroundColor: '#FF385C',
                  color: '#fff',
                  padding: '3px 10px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                }}>
                  {listing.type}
                </span>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: '1rem' }}>{listing.title}</h3>
                  <span style={{ color: '#FF385C', fontWeight: '600' }}>⭐ {listing.rating}</span>
                </div>

                <p style={{ color: '#717171', fontSize: '0.85rem', margin: '0 0 5px' }}>
                  📍 {listing.location}
                </p>
                <p style={{ color: '#717171', fontSize: '0.85rem', margin: '0 0 5px' }}>
                  🛏 {listing.bedrooms} bed · 🚿 {listing.bathrooms} bath · 👥 {listing.maxGuests} guests
                </p>
                <p style={{ color: '#717171', fontSize: '0.85rem', margin: '0 0 12px' }}>
                  {listing.description.substring(0, 70)}...
                </p>

                <strong style={{ color: '#222', fontSize: '1rem' }}>
                  ₦{listing.price.toLocaleString()}
                  <span style={{ fontWeight: '400', color: '#717171' }}> / night</span>
                </strong>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListingsPage;