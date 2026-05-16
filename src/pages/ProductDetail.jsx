import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchSneakerById, clearSelected } from "../redux/slices/sneakersSlice";
import { addToCart } from "../redux/slices/cartSlice";
import { toggleFavorite } from "../redux/slices/favoritesSlice";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedItem: sneaker, loading, error } = useSelector((state) => state.sneakers);
  const favorites = useSelector((state) => state.favorites.items);
  const isFav = favorites.some((i) => i.id === sneaker?.id);

  useEffect(() => {
    dispatch(fetchSneakerById(id));
    return () => dispatch(clearSelected());
  }, [dispatch, id]);

  if (loading) return <div className="detail-state">Loading...</div>;
  if (error) return <div className="detail-state error">Ошибка: {error}</div>;
  if (!sneaker) return null;

  return (
    <div className="detail">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="detail-content">
        <div className="detail-image">
          <img src={sneaker.image} alt={sneaker.name} />
        </div>
        <div className="detail-info">
          <span className="detail-brand">{sneaker.brand}</span>
          <h1>{sneaker.name}</h1>
          <p className="detail-desc">{sneaker.description}</p>
          <div className="detail-sizes">
            <p>Размеры:</p>
            <div className="sizes-grid">
              {Array.isArray(sneaker.size)
                ? sneaker.size.map((s) => (
                    <span key={s} className="size-tag">{s}</span>
                  ))
                : sneaker.size?.split(",").map((s) => (
                    <span key={s} className="size-tag">{s.trim()}</span>
                  ))}
            </div>
          </div>
          <p className="detail-price">{Number(sneaker.price).toLocaleString()} сом</p>
          <div className="detail-btns">
            <button className="buy-btn" onClick={() => dispatch(addToCart(sneaker))}>
              Добавить в корзину
            </button>
            <button
              className={`fav-btn-detail ${isFav ? "active" : ""}`}
              onClick={() => dispatch(toggleFavorite(sneaker))}
            >
              {isFav ? "♥" : "♡"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;