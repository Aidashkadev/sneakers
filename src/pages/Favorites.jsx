import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import SneakerCard from "../components/SneakerCard";
import "./Favorites.css";

const Favorites = () => {
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.favorites);

  if (items.length === 0) {
    return (
      <div className="fav-empty">
        <h2>Избранное пустое ♡</h2>
        <p>Добавляй кроссовки которые нравятся!</p>
        <button onClick={() => navigate("/catalog")}>Перейти в каталог</button>
      </div>
    );
  }

  return (
    <div className="favorites">
      <h1>ИЗБРАННОЕ</h1>
      <div className="fav-grid">
        {items.map((sneaker) => (
          <SneakerCard key={sneaker.id} sneaker={sneaker} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;