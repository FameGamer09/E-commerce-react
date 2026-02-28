
import React from 'react';

export default function Footer() {
  const footerColumn = {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  };

  return (
    <footer style={{ backgroundColor: '#f9f9f9', padding: '60px 10%', borderTop: '1px solid #eee' }}>
      <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1.5fr' }}>
        
        {}
        <div style={footerColumn}>
          <h3><strong>LOGO</strong></h3>
          <p>Follow us on social media for the latest updates and trends.</p>
          <div style={{ display: 'flex', gap: '15px' }}>f t i p</div>
        </div>

        {}
        <div style={footerColumn}>
          <h4>SHOP</h4>
          <span>Women</span><span>Men</span><span>Kids</span><span>Accessories</span>
        </div>

        {}
        <div style={footerColumn}>
          <h4>HELP</h4>
          <span>Support</span><span>Shipping</span><span>Returns</span><span>FAQs</span>
        </div>

        {}
        <div style={footerColumn}>
          <h4>ABOUT</h4>
          <span>Our Story</span><span>Careers</span><span>Press</span>
        </div>

        {}
        <div style={footerColumn}>
          <h4>NEWSLETTER</h4>
          <p>Get the latest news and offers.</p>
          <div style={{ display: 'flex' }}>
            <input type="email" placeholder="Email Address" style={{ padding: '8px', border: '1px solid #ccc', width: '100%' }} />
            <button className="btn-primary">GO</button>
          </div>
        </div>

      </div>
      <div style={{ textAlign: 'center', marginTop: '40px', borderTop: '1px solid #eee', paddingTop: '20px', color: '#888' }}>
        © 2026 Your Store. All rights reserved.
      </div>
    </footer>
  );
}