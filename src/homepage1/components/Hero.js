export default function Hero() {
  return (
    <section style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f5f5f5', height: '400px' }}>
      <div style={{ flex: 1 }}>
        <p>NEW TREND</p>
        <h1>COLLUSION</h1>
        <p>An exclusive selection of this season's trends.</p>
        <button className="btn-primary">SHOP NOW</button>
      </div>
      <div style={{ flex: 1, height: '100%', backgroundColor: '#e0e0e0' }}>
        {/* Placeholder for Hero Image */}
      </div>
    </section>
  );
}