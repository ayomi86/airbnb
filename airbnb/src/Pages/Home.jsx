import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/listings')
      .then((res) => res.json())
      .then((data) => setListings(data));
  }, []);

  return (
    <div style={{ fontFamily: 'Poppins, sans-serif', color: '#222' }}>

      {/* HERO SECTION */}
      <section style={{
        backgroundImage: "url('https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
      }}>
        <div style={{
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '50px 40px',
          borderRadius: '12px',
        }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '15px' }}>
            Home Away From Home
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>
            Get Comfortable unique homes, apartments and villas around Nigeria.
          </p>
          <button
            onClick={() => navigate('/listings')}
            style={{
              backgroundColor: '#FF385C',
              color: '#fff',
              padding: '14px 30px',
              borderRadius: '8px',
              border: 'none',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Explore Listings
          </button>
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section style={{ padding: '60px 40px', backgroundColor: '#f7f7f7' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '40px' }}>
          Featured Listings
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '25px',
          maxWidth: '1100px',
          margin: '0 auto',
        }}>
          {listings.slice(0, 3).map((listing) => (
            <div key={listing.id} style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
              overflow: 'hidden',
              cursor: 'pointer',
            }}
              onClick={() => navigate(`/listings/${listing.id}`)}
            >
              <img
                src={listing.imageUrl}
                alt={listing.title}
                style={{ width: '100%', height: '220px', objectFit: 'cover' }}
              />
              <div style={{ padding: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <h3 style={{ margin: '0 0 8px' }}>{listing.title}</h3>
                  <span style={{ color: '#FF385C', fontWeight: '600' }}>⭐ {listing.rating}</span>
                </div>
                <p style={{ color: '#717171', fontSize: '0.9rem', margin: '0 0 10px' }}>
                  📍 {listing.location}
                </p>
                <p style={{ color: '#717171', fontSize: '0.85rem', margin: '0 0 12px' }}>
                  {listing.description.substring(0, 80)}...
                </p>
<strong style={{ color: '#222' }}>₦{listing.price.toLocaleString()} <span style={{ fontWeight: '400', color: '#717171' }}>/ night</span></strong>              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section style={{
        padding: '60px 20px',
        backgroundColor: '#FF385C',
        color: '#fff',
        textAlign: 'center',
      }}>
        <h2 style={{ marginBottom: '15px', fontSize: '2rem' }}>Ready to find your next stay?</h2>
        <p style={{ marginBottom: '25px', fontSize: '1.1rem' }}>
          Browse all our listings and book your perfect getaway today.
        </p>
        <button
          onClick={() => navigate('/listings')}
          style={{
            backgroundColor: '#fff',
            color: '#FF385C',
            padding: '12px 30px',
            borderRadius: '8px',
            border: 'none',
            fontWeight: '600',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          Browse All Listings
        </button>
      </section>

      {/* FOOTER */}
      <footer style={{
        backgroundColor: '#222',
        color: '#ccc',
        textAlign: 'center',
        padding: '20px',
        fontSize: '0.9rem',
      }}>
        © {new Date().getFullYear()} Airbnb. All rights reserved.
      </footer>

    </div>
  );
};

export default Home;