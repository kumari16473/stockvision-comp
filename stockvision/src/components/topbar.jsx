function TopBar() {
  return (
    <header className="topbar">

      <div className="search-container">
        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Search ticker or company (Cmd+K)"
        />
      </div>

      <div className="topbar-right">

        <div className="market-status">
          <span className="market-dot"></span>
          <span>NYSE: OPEN</span>
        </div>

        <div className="notification">
          ♧
        </div>

        <div className="user-avatar">
          JD
        </div>

      </div>

    </header>
  );
}

export default TopBar;