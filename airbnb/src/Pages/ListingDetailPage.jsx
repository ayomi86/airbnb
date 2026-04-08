import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ListingDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [guests, setGuests] = useState(1);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

 useEffect(() => {
    fetch(`http://localhost:5000/listings?id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) {
          setListing(data[0]);
        } else {
          setError('Listing not found');
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = (end - start) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const nights = calculateNights();
  const total = nights * (listing?.price || 0);

  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;
  if (error) return <div style={{ padding: '40px', textAlign: 'center' }}>Error: {error}</div>;
  if (!listing) return <div style={{ padding: '40px', textAlign: 'center' }}>Listing not found</div>;

  return (
    <div style={{ fontFamily: 'Poppins, sans-serif', color: '#222', maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate('/listings')}
        style={{
          backgroundColor: 'transparent',
          border: '1px solid #ddd',
          padding: '8px 16px',
          borderRadius: '8px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontSize: '0.9rem',
        }}
      >
        ← Back to Listings
      </button>

      {/* TITLE */}
      <h1 style={{ fontSize: '2rem', marginBottom: '5px' }}>{listing.title}</h1>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <p style={{ color: '#717171' }}>📍 {listing.location}</p>
        <span style={{ color: '#FF385C', fontWeight: '600', fontSize: '1.1rem' }}>⭐ {listing.rating}</span>
      </div>

      {/* IMAGE */}
      <img
        src={listing.imageUrl}
        alt={listing.title}
        style={{ width: '100%', height: '450px', objectFit: 'cover', borderRadius: '12px', marginBottom: '30px' }}
      />

      {/* CONTENT */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '40px' }}>

        {/* LEFT SIDE */}
        <div>
          {/* HOST */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid #ebebeb', marginBottom: '20px' }}>
            <div>
              <h2 style={{ margin: '0 0 5px' }}>Hosted by {listing.host}</h2>
              <p style={{ color: '#717171', margin: 0 }}>
                🛏 {listing.bedrooms} bedrooms · 🚿 {listing.bathrooms} bathrooms · 👥 {listing.maxGuests} guests max
              </p>
            </div>
            <div style={{
              width: '50px', height: '50px', borderRadius: '50%',
              backgroundColor: '#FF385C', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.2rem', fontWeight: 'bold',
            }}>
              {listing.host[0]}
            </div>
          </div>

          {/* TYPE */}
          <div style={{ paddingBottom: '20px', borderBottom: '1px solid #ebebeb', marginBottom: '20px' }}>
            <span style={{
              backgroundColor: '#FF385C', color: '#fff',
              padding: '4px 12px', borderRadius: '20px',
              fontSize: '0.85rem', fontWeight: '600',
            }}>
              {listing.type}
            </span>
          </div>

          {/* DESCRIPTION */}
          <div style={{ paddingBottom: '20px', borderBottom: '1px solid #ebebeb', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '10px' }}>About this place</h3>
            <p style={{ color: '#717171', lineHeight: '1.7' }}>{listing.description}</p>
          </div>

          {/* AMENITIES */}
          <div>
            <h3 style={{ marginBottom: '15px' }}>What this place offers</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {listing.amenities.map((amenity, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#717171' }}>
                  ✅ {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - BOOKING CARD */}
        <div style={{
          border: '1px solid #ddd',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          height: 'fit-content',
          position: 'sticky',
          top: '100px',
        }}>
          <h2 style={{ marginBottom: '5px' }}>
            ₦{listing.price.toLocaleString()}
            <span style={{ fontWeight: '400', color: '#717171', fontSize: '1rem' }}> / night</span>
          </h2>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '5px' }}>Check In</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.9rem' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '5px' }}>Check Out</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.9rem' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '5px' }}>Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.9rem' }}
            >
              {[...Array(listing.maxGuests)].map((_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1} guest{i + 1 > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>

          {/* PRICE BREAKDOWN */}
          {nights > 0 && (
            <div style={{ borderTop: '1px solid #ebebeb', paddingTop: '15px', marginBottom: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#717171' }}>
                <span>₦{listing.price.toLocaleString()} × {nights} night{nights > 1 ? 's' : ''}</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '1rem' }}>
                <span>Total</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
            </div>
          )}

          <button style={{
            width: '100%',
            backgroundColor: '#FF385C',
            color: '#fff',
            padding: '14px',
            borderRadius: '8px',
            border: 'none',
            fontWeight: '600',
            fontSize: '1rem',
            cursor: 'pointer',
          }}>
            Reserve
          </button>
        </div>

      </div>
    </div>
  );
};

export default ListingDetailPage;