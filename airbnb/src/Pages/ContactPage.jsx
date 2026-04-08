import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ fontFamily: 'Poppins, sans-serif', color: '#222' }}>

      {/* HERO */}
      <section style={{
        backgroundColor: '#FF385C',
        color: '#fff',
        padding: '60px 20px',
        textAlign: 'center',
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Contact Us</h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
          Have a question or need help? We'd love to hear from you.
        </p>
      </section>

      {/* CONTENT */}
      <section style={{
        maxWidth: '1000px',
        margin: '60px auto',
        padding: '0 20px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '40px',
      }}>

        {/* LEFT - CONTACT INFO */}
        <div>
          <h2 style={{ marginBottom: '20px' }}>Get in Touch</h2>
          <p style={{ color: '#717171', lineHeight: '1.7', marginBottom: '30px' }}>
            Whether you have a question about a listing, need help with a booking,
            or just want to say hello — our team is ready to help you.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={infoCardStyle}>
              <span style={{ fontSize: '1.5rem' }}>📍</span>
              <div>
                <h4 style={{ margin: '0 0 4px' }}>Address</h4>
                <p style={{ margin: 0, color: '#717171' }}>Lagos Island, Lagos, Nigeria</p>
              </div>
            </div>

            <div style={infoCardStyle}>
              <span style={{ fontSize: '1.5rem' }}>📧</span>
              <div>
                <h4 style={{ margin: '0 0 4px' }}>Email</h4>
                <p style={{ margin: 0, color: '#717171' }}>support@dgreathomes.com</p>
              </div>
            </div>

            <div style={infoCardStyle}>
              <span style={{ fontSize: '1.5rem' }}>📞</span>
              <div>
                <h4 style={{ margin: '0 0 4px' }}>Phone</h4>
                <p style={{ margin: 0, color: '#717171' }}>+234 800 000 0000</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT - FORM */}
        <div style={{
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
        }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🎉</div>
              <h3 style={{ marginBottom: '10px' }}>Message Sent!</h3>
              <p style={{ color: '#717171' }}>We'll get back to you as soon as possible.</p>
              <button
                onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}
                style={{
                  marginTop: '20px',
                  backgroundColor: '#FF385C',
                  color: '#fff',
                  padding: '10px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: '600',
                }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2 style={{ marginBottom: '20px' }}>Send a Message</h2>

              <div style={fieldStyle}>
                <label style={labelStyle}>Your Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Ayomi"
                  style={inputStyle}
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>Email Address</label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="e.g. ayomi@email.com"
                  style={inputStyle}
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message here..."
                  style={{ ...inputStyle, height: '130px', resize: 'vertical' }}
                />
              </div>

              <button type="submit" style={{
                width: '100%',
                backgroundColor: '#FF385C',
                color: '#fff',
                padding: '12px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: '600',
                fontSize: '1rem',
                cursor: 'pointer',
              }}>
                Send Message
              </button>
            </form>
          )}
        </div>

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

const infoCardStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '15px',
  backgroundColor: '#f7f7f7',
  padding: '15px',
  borderRadius: '10px',
};

const fieldStyle = { marginBottom: '18px' };
const labelStyle = { display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '0.9rem' };
const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' };

export default ContactPage;