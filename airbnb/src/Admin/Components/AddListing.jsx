import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddListing = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    price: '',
    location: '',
    host: '',
    rating: '',
    bedrooms: '',
    bathrooms: '',
    maxGuests: '',
    type: 'Apartment',
    amenities: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newListing = {
      ...formData,
      id: Date.now().toString(),
      price: Number(formData.price),
      rating: Number(formData.rating),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      maxGuests: Number(formData.maxGuests),
      amenities: formData.amenities.split(',').map((a) => a.trim()),
      date: new Date().toISOString().split('T')[0],
    };

    await fetch('http://localhost:5000/listings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newListing),
    });

    navigate('/admin/manage-listings');
  };

  return (
    <div>
      <h1 style={{ marginBottom: '30px', color: '#222' }}>Add New Listing</h1>

      <form onSubmit={handleSubmit} style={{
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '12px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
        maxWidth: '700px',
      }}>

        {/* TITLE */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Title</label>
          <input name="title" value={formData.title} onChange={handleChange} required style={inputStyle} placeholder="e.g. Cozy Apartment in Lagos" />
        </div>

        {/* DESCRIPTION */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} required style={{ ...inputStyle, height: '120px', resize: 'vertical' }} placeholder="Describe the listing..." />
        </div>

        {/* IMAGE URL */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Image URL</label>
          <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} style={inputStyle} placeholder="Paste an image URL" />
          {formData.imageUrl && (
            <img src={formData.imageUrl} alt="Preview" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', marginTop: '10px' }} />
          )}
        </div>

        {/* PRICE & LOCATION */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Price per Night (₦)</label>
            <input name="price" type="number" value={formData.price} onChange={handleChange} required style={inputStyle} placeholder="e.g. 75000" />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Location</label>
            <input name="location" value={formData.location} onChange={handleChange} required style={inputStyle} placeholder="e.g. Lagos Island, Lagos" />
          </div>
        </div>

        {/* HOST & RATING */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Host Name</label>
            <input name="host" value={formData.host} onChange={handleChange} required style={inputStyle} placeholder="e.g. Ayomi" />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Rating (1-5)</label>
            <input name="rating" type="number" min="1" max="5" step="0.1" value={formData.rating} onChange={handleChange} style={inputStyle} placeholder="e.g. 4.8" />
          </div>
        </div>

        {/* BEDROOMS, BATHROOMS, GUESTS */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Bedrooms</label>
            <input name="bedrooms" type="number" value={formData.bedrooms} onChange={handleChange} required style={inputStyle} placeholder="e.g. 2" />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Bathrooms</label>
            <input name="bathrooms" type="number" value={formData.bathrooms} onChange={handleChange} required style={inputStyle} placeholder="e.g. 1" />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Max Guests</label>
            <input name="maxGuests" type="number" value={formData.maxGuests} onChange={handleChange} required style={inputStyle} placeholder="e.g. 4" />
          </div>
        </div>

        {/* TYPE */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Type</label>
          <select name="type" value={formData.type} onChange={handleChange} style={inputStyle}>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="Studio">Studio</option>
            <option value="House">House</option>
            <option value="Cabin">Cabin</option>
          </select>
        </div>

        {/* AMENITIES */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Amenities (comma separated)</label>
          <input name="amenities" value={formData.amenities} onChange={handleChange} style={inputStyle} placeholder="e.g. WiFi, Pool, Kitchen, Parking" />
        </div>

        {/* BUTTONS */}
        <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
          <button type="submit" style={{
            backgroundColor: '#FF385C', color: '#fff',
            padding: '12px 25px', borderRadius: '8px',
            border: 'none', fontWeight: '600',
            fontSize: '1rem', cursor: 'pointer',
          }}>
            Add Listing
          </button>
          <button type="button" onClick={() => navigate('/admin/manage-listings')} style={{
            backgroundColor: '#fff', color: '#222',
            padding: '12px 25px', borderRadius: '8px',
            border: '1px solid #ddd', fontWeight: '600',
            fontSize: '1rem', cursor: 'pointer',
          }}>
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
};

const fieldStyle = { marginBottom: '20px' };
const labelStyle = { display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '0.9rem', color: '#222' };
const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' };

export default AddListing;