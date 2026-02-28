export default function Navbar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 10%', borderBottom: '1px solid #ddd' }}>
      <div className="logo"><strong>LOGO</strong></div>
      <div className="menu" style={{ display: 'flex', gap: '20px' }}>
        <span>HOME</span><span>SHOP</span><span>BLOG</span><span>PAGES</span><span>CONTACT</span>
      </div>
      <div className="icons">🔍 ❤️ 👜</div>
    </nav>
  );
}