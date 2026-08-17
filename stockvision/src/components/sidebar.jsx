function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="brand">
        <h2>StockVision</h2>
        <span>Institutional Grade</span>
      </div>

      <nav className="main-nav">

        <div className="nav-item">
          <span>▦</span>
          Dashboard
        </div>

        <div className="nav-item">
          <span>⌕</span>
          Stock Screener
        </div>

        <div className="nav-item">
          <span>▥</span>
          Technical Analysis
        </div>

        <div className="nav-item active">
          <span>↔</span>
          Stock Comparison
        </div>

        <div className="nav-item">
          <span>▣</span>
          Portfolio Tracker
        </div>

        <div className="nav-item">
          <span>▤</span>
          News & Sentiment
        </div>

        <div className="nav-item">
          <span>◈</span>
          Sector Analysis
        </div>

        <div className="nav-item">
          <span>▧</span>
          Reports
        </div>

      </nav>

      <div className="bottom-nav">

        <div className="nav-item">
          <span>⚙</span>
          Settings
        </div>

        <div className="nav-item">
          <span>●</span>
          Profile
        </div>

        <div className="nav-item">
          <span>⇥</span>
          Logout
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;