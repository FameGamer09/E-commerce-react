
import React from 'react';

export default function Collections() {
  const cardStyle = {
    backgroundColor: '#f4f4f4',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    height: '200px',
    border: '1px solid #eee'
  };

  return (
    <section className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
      {}
      <div style={{ ...cardStyle, height: '420px', position: 'relative' }}>
        <h2 style={{ fontSize: '2rem' }}>WOMEN COLLECTION</h2>
        <button className="btn-primary" style={{ width: 'fit-content' }}>SHOP NOW</button>
        <div style={{ position: 'absolute', right: '20px', bottom: '20px', width: '200px', height: '300px', border: '1px solid #ccc' }}>
          {}
        </div>
      </div>

      {}
      <div style={{ display: 'grid', gap: '20px' }}>
        <div style={cardStyle}>
          <h3>MEN COLLECTION</h3>
          <button className="btn-primary" style={{ fontSize: '12px' }}>SHOP NOW</button>
        </div>
        <div style={cardStyle}>
          <h3>KIDS COLLECTION</h3>
          <button className="btn-primary" style={{ fontSize: '12px' }}>SHOP NOW</button>
        </div>
        <div style={{ ...cardStyle, backgroundColor: '#fff', border: '2px dashed #ccc' }}>
          <h3>GIFT CARDS</h3>
          <p>Discount up to 50%</p>
        </div>
      </div>
    </section>
  );
}