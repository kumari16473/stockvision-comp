import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import ComparisonHeader from "./components/ComparisonHeader";
import SummaryStats from "./components/SummaryStats";
import StockCard from "./components/StockCard";
import { stocks } from "./data/stocks";
import "./App.css";

function App() {
  return (
    <div className="app">

      <Sidebar />

      <main className="main-content">

        <TopBar />

        <div className="dashboard-content">

          <ComparisonHeader />

          <SummaryStats />

          <section className="stock-grid">
            {stocks.map((stock) => (
              <StockCard
                key={stock.symbol}
                stock={stock}
              />
            ))}
          </section>

        </div>

      </main>

    </div>
  );
}

export default App;