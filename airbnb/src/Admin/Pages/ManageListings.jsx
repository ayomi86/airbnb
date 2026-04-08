import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ManageListings = () => {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/listings')
      .then((res) => res.json())
      .then((data) => setListings(data));
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      await fetch(`http://localhost:5000/listings/${id}`, { method: 'DELETE' });
      setListings(listings.filter((l) => l.id !== id));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#222' }}>Manage Listings</h1>
        <button
          onClick={() => navigate('/admin/add-listing')}
          style={{ backgroundColor: '#FF385C', color: '#fff', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer' }}
        >
          ➕ Add New Listing
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {listings.map((listing) => (
          <div key={listing.id} style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}>
            <img
              src={listing.imageUrl}
              alt={listing.title}
              style={{ width: '100px', height: '70px', objectFit: 'cover', borderRadius: '8px' }}
            />
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 5px' }}>{listing.title}</h3>
              <p style={{ color: '#717171', margin: '0 0 3px', fontSize: '0.9rem' }}>📍 {listing.location}</p>
              <p style={{ color: '#717171', margin: 0, fontSize: '0.9rem' }}>₦{listing.price.toLocaleString()} / night · ⭐ {listing.rating}</p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => navigate(`/admin/edit-listing/${listing.id}`)}
                style={{ backgroundColor: '#222', color: '#fff', padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '500' }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(listing.id)}
                style={{ backgroundColor: '#FF385C', color: '#fff', padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '500' }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageListings;