import { useContext, useState } from "react";
import "./Home.css";
import { CoinContext } from "../../Context/CoinContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { allCoin, currency, loading, error } = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState(null);
  const [input, setInput] = useState("");

  const inputHandler = (event) => {
    setInput(event.target.value);

    if (event.target.value === "") {
      setDisplayCoin(null);
    }
  };

  const searchHandler = (event) => {
    event.preventDefault();

    const coins = allCoin.filter((item) => {
      return item.name.toLowerCase().includes(input.toLowerCase());
    });

    setDisplayCoin(coins);
  };

  const coinsToDisplay = displayCoin ?? allCoin;

  return (
    <div className="home">
      <div className="hero">
        <h1>Largest Crypto Marketplace</h1>
        <p>
          Buy, sell, and track cryptocurrencies in real time.
          CryptoPlace gives you secure access to global markets
          with instant price updates and powerful trading tools.
        </p>

        <form onSubmit={searchHandler}>
          <input
            onChange={inputHandler}
            list="coinlist"
            value={input}
            type="text"
            placeholder="Search crypto.."
            required
          />

          <datalist id="coinlist">
            {allCoin.map((item, index) => (
              <option key={index} value={item.name} />
            ))}
          </datalist>

          <button type="submit">Search</button>
        </form>
      </div>

      <div className="crypto-table">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p style={{ textAlign: "center" }}>24H Change</p>
          <p className="market-cap">Market Cap</p>
        </div>

        {loading && (
          <p style={{ textAlign: "center", padding: "20px" }}>
            Loading market data...
          </p>
        )}

        {error && (
          <p style={{ textAlign: "center", padding: "20px", color: "#ff4646" }}>
            {error}
          </p>
        )}

        {!loading &&
          !error &&
          coinsToDisplay.slice(0, 10).map((item) => (
            <Link
              to={`/coin/${item.id}`}
              className="table-layout"
              key={item.id}
            >
              <p>{item.market_cap_rank}</p>

              <div>
                <img src={item.image} alt="" />
                <p>{item.name + " - " + item.symbol}</p>
              </div>

              <p>
                {currency.symbol} {item.current_price?.toLocaleString()}
              </p>

              <p
                className={
                  item.price_change_percentage_24h > 0 ? "green" : "red"
                }
              >
                {Math.floor(item.price_change_percentage_24h * 100) / 100}
              </p>

              <p className="market-cap">
                {currency.symbol} {item.market_cap?.toLocaleString()}
              </p>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default Home;