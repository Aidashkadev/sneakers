import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchSneakers } from "../redux/slices/sneakersSlice";
import "./Home.css";

const brands = [
  { name: "Nike", color: "#e8c840", img: "https://images.stockx.com/images/Nike-Dunk-Low-Retro-White-Black-Panda-Product.jpg" },
  { name: "Adidas", color: "#4a90d9", img: "https://images.stockx.com/images/Adidas-Samba-OG-White-Black-Gum-Product.jpg" },
  { name: "Jordan", color: "#c0392b", img: "https://images.stockx.com/images/Air-Jordan-1-Retro-High-OG-Chicago-2015-Product.jpg" },
];

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleBrand = (brand) => {
    dispatch(fetchSneakers());
    navigate(`/catalog?brand=${brand}`);
  };

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-text">
          <p className="hero-sub">NEW COLLECTION 2025</p>
          <h1>FIND YOUR <span>PERFECT</span> SNEAKER</h1>
          <p className="hero-desc">Брендовые кроссовки с доставкой по Кыргызстану</p>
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
              style={{ backgroundColor: b.color }}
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