
function StockCard({ stock }) {
  return (
    <div className="stock-card">

      <div className="stock-heading">

        <div className="stock-symbol-icon">
          {stock.symbol.charAt(0)}
        </div>

        <div>
          <h3>{stock.symbol}</h3>
          <span>{stock.company}</span>
        </div>

      </div>


      <div className="stock-info">

        <div className="stock-row">
          <span>Price</span>
          <strong>{stock.price}</strong>
        </div>

        <div className="stock-row">
          <span>Market Cap</span>
          <strong>{stock.marketCap}</strong>
        </div>

        <div className="stock-row">
          <span>PE Ratio</span>
          <strong>{stock.peRatio}</strong>
        </div>

        <div className="stock-row">
          <span>Avg Vol</span>
          <strong>{stock.avgVol}</strong>
        </div>

        <div className="stock-row">
          <span>Div Yield</span>
          <strong>{stock.dividend}</strong>
        </div>

      </div>


      <button className="view-details">
        VIEW DETAILS
      </button>

    </div>
  );
}

export default StockCard;