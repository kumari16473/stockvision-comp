function ComparisonHeader() {
  return (
    <section className="comparison-header">

      <div className="comparison-title">
        <h1>Asset Comparison</h1>

        <p>
          Analyze performance metrics for up to 4 concurrent assets.
        </p>
      </div>

      <div className="asset-controls">

        <button className="asset-tag">
          NVDA <span>×</span>
        </button>

        <button className="asset-tag">
          AMD <span>×</span>
        </button>

        <button className="asset-tag">
          INTC <span>×</span>
        </button>

        <button className="asset-tag">
          ARM <span>×</span>
        </button>

        <button className="add-asset">
          + ADD ASSET
        </button>

      </div>

    </section>
  );
}

export default ComparisonHeader;