import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Poppins, sans-serif' }}>

      {/* SIDEBAR */}
      <div style={{
        width: '250px',
        backgroundColor: '#222',
        color: '#fff',
        padding: '30px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}>
        <h2 style={{ color: '#FF385C', marginBottom: '30px' }}>🏠 Admin</h2>

        <Link to="/admin/dashboard" style={sidebarLink}>📊 Dashboard</Link>
        <Link to="/admin/manage-listings" style={sidebarLink}>🏘 Manage Listings</Link>
        <Link to="/admin/add-listing" style={sidebarLink}>➕ Add Listing</Link>
        <Link to="/" style={{ ...sidebarLink, marginTop: 'auto', color: '#FF385C' }}>← Back to Site</Link>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: '40px', backgroundColor: '#f7f7f7' }}>
        <Outlet />
      </div>

    </div>
  );
};

const sidebarLink = {
  color: '#fff',
  textDecoration: 'none',
  padding: '10px 15px',
  borderRadius: '8px',
  fontSize: '0.95rem',
  display: 'block',
  backgroundColor: 'rgba(255,255,255,0.05)',
};

export default AdminLayout;