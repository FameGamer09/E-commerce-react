export default function ProductGrid() {
  const products = [1, 2, 3, 4, 5, 6, 7, 8]; // Placeholder count
  return (
    <section>
      <h2 style={{ textAlign: 'center' }}>OUR TRENDY PRODUCTS</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '30px' }}>
        {products.map(p => (
          <div key={p} style={{ textAlign: 'center' }}>
            <div style={{ height: '250px', backgroundColor: '#eee', marginBottom: '10px' }}></div>
            <p>Product Name</p>
            <p><strong>$15.00</strong></p>
          </div>
        ))}
      </div>
    </section>
  );
}