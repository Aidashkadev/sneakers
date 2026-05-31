import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchSneakers } from "../redux/slices/sneakersSlice";
import "./Home.css";


const brands = [
  {
    name: "NIKE",
    gradient: "linear-gradient(135deg, #111, #333)",
    img: "https://www.truetosole.hu/cdn/shop/products/True-to-Sole-Nike-Dunk-Low-Retro-Black-White-02_e864066a-9b7a-4dbd-b618-5037ad79108d.png?v=1653054125&width=1000",
  },
  {
    name: "ADIDAS",
    gradient: "linear-gradient(135deg, #0f172a, #334155)",
    img: "https://cdn-old.kickavenue.com/eyJidWNrZXQiOiJraWNrYXZlbnVlLWFzc2V0cyIsImtleSI6InByb2R1Y3RzLzU3Mjg3LzBlMWM1Nzk1YTUxYzNlMDU3Y2NkNTA2NDdlMDM2ZTdlLnBuZyIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6MTQwMH19fQ==",
  },
  {
    name: "JORDAN",
    gradient: "linear-gradient(135deg, #7f1d1d, #dc2626)",
    img: "https://ir.ebaystatic.com/pictures/aw/pics/sneakers/s_l640_9652c740d2.png",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleBrand = (brand) => {
    dispatch(fetchSneakers(brand));
    navigate(`/catalog?brand=${brand}`);
  };

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-text">
          <p className="hero-sub">NEW COLLECTION 2026</p>
          <h1>FIND YOUR <span>PERFECT</span> SNEAKER</h1>
          <p className="hero-desc">Первые брендовые кроссовки в Кыргызстане</p>
          <button className="hero-btn" onClick={() => navigate("/catalog")}>
            Shop Now →
          </button>
        </div>
      </div>

      <div className="brands-section">
        <h2>SHOP BY BRAND</h2>
        <div className="brands-grid">
          {brands.map((b) => (
            <div
              key={b.name}
              className="brand-card"
              style={{ background: b.gradient }}
              onClick={() => handleBrand(b.name)}
            >
              <span className="brand-label">{b.name}</span>
              <img src={b.img} alt={b.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;