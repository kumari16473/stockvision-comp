function SummaryStats() {
  return (
    <section className="summary-stats">

      <div className="summary-card">
        <div>
          <span className="summary-label">
            BEST PERFORMER (30D)
          </span>

          <strong>NVDA</strong>

          <span className="summary-value">
            +18.4%
          </span>
        </div>

        <span className="summary-icon">↗</span>
      </div>


      <div className="summary-card">
        <div>
          <span className="summary-label">
            HIGHEST VOLUME
          </span>

          <strong>AMD</strong>

          <span className="summary-value">
            112M
          </span>
        </div>

        <span className="summary-icon">▥</span>
      </div>


      <div className="summary-card">
        <div>
          <span className="summary-label">
            LOWEST P/E RATIO
          </span>

          <strong>INTC</strong>

          <span className="summary-value">
            32.4x
          </span>
        </div>

        <span className="summary-icon">◉</span>
      </div>

    </section>
  );
}

export default SummaryStats;