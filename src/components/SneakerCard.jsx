import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../redux/slices/cartSlice";
import { toggleFavorite } from "../redux/slices/favoritesSlice";
import "./SneakerCard.css";

const SneakerCard = ({ sneaker }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const favorites = useSelector((state) => state.favorites.items);
  const isFav = favorites.some((i) => i.id === sneaker.id);

  return (
    <div className="card" onClick={() => navigate(`/product/${sneaker.id}`)}>
      <div className="card-image">
        <img src={sneaker.image} alt={sneaker.name} />
        <button
          className={`fav-btn ${isFav ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            dispatch(toggleFavorite(sneaker));
          }}
        >
          {isFav ? "♥" : "♡"}
        </button>
      </div>
      <div className="card-info">
        <span className="card-brand">{sneaker.brand}</span>
        <h3 className="card-name">{sneaker.name}</h3>
        <div className="card-bottom">
          <span className="card-price">{Number(sneaker.price).toLocaleString()} сом</span>
          <button
            className="add-btn"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(addToCart(sneaker));
            }}
          >
            + Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default SneakerCard;