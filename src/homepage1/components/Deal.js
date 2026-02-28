// homepage/components/Deal.js
import React from 'react';

export default function Deal() {
  return (
    <section style={{ backgroundColor: '#fafafa', margin: '40px 10%', display: 'flex', alignItems: 'center', padding: '60px' }}>
      <div style={{ flex: 1 }}>
        <p style={{ letterSpacing: '2px', color: '#888' }}>DEAL OF THE WEEK</p>
        <h2 style={{ fontSize: '2.5rem', margin: '10px 0' }}>Multi-brand Fashion House</h2>
        <div style={{ display: 'flex', gap: '20px', margin: '20px 0' }}>
          <div><strong>08</strong> <br/> Days</div>
          <div><strong>12</strong> <br/> Hours</div>
          <div><strong>45</strong> <br/> Mins</div>
          <div><strong>30</strong> <br/> Secs</div>
        </div>
        <button className="btn-primary">SHOP NOW</button>
      </div>
      <div style={{ flex: 1, textAlign: 'right' }}>
        <div style={{ width: '300px', height: '300px', backgroundColor: '#ddd', display: 'inline-block' }}>
           {}
        </div>
      </div>
    </section>
  );
}