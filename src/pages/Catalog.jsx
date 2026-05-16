import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchSneakers, setSearchQuery, setSelectedBrand, deleteSneaker } from "../redux/slices/sneakersSlice";
import { filterSneakers, getBrands } from "../utils/helpers";
import SneakerCard from "../components/SneakerCard";
import "./Catalog.css";

const Catalog = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { items, loading, error, searchQuery, selectedBrand } = useSelector(
    (state) => state.sneakers
  );

  useEffect(() => {
    dispatch(fetchSneakers());
  }, [dispatch]);

  useEffect(() => {
    const brand = searchParams.get("brand");
    if (brand) dispatch(setSelectedBrand(brand));
  }, [searchParams, dispatch]);

  const filtered = filterSneakers(items, searchQuery, selectedBrand);
  const brands = getBrands(items);

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>ALL SNEAKERS</h1>
        <input
          type="text"
          placeholder="Search sneakers..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          className="search-input"
        />
      </div>

      <div className="filter-bar">
        {brands.map((b) => (
          <button
            key={b}
            className={`filter-btn ${selectedBrand === b ? "active" : ""}`}
            onClick={() => dispatch(setSelectedBrand(b))}
          >
            {b}
          </button>
        ))}
      </div>

      {loading && <div className="state-msg">Loading...</div>}
      {error && <div className="state-msg error">Ошибка: {error}</div>}
      {!loading && !error && filtered.length === 0 && (
        <div className="state-msg">Кроссовки не найдены 😕</div>
      )}

      <div className="catalog-grid">
        {filtered.map((sneaker) => (
          <SneakerCard key={sneaker.id} sneaker={sneaker} />
        ))}
      </div>
    </div>
  );
};

export default Catalog;