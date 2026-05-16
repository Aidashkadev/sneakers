import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchSneakers, setSearchQuery, setSelectedBrand } from "../redux/slices/sneakersSlice";
import { filterSneakers, getBrands } from "../utils/helpers";

const useSneakers = () => {
  const dispatch = useDispatch();
  const { items, loading, error, searchQuery, selectedBrand } = useSelector(
    (state) => state.sneakers
  );

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchSneakers());
    }
  }, [dispatch, items.length]);

  const filtered = filterSneakers(items, searchQuery, selectedBrand);
  const brands = getBrands(items);

  return {
    items: filtered,
    loading,
    error,
    searchQuery,
    selectedBrand,
    brands,
    setSearchQuery: (q) => dispatch(setSearchQuery(q)),
    setSelectedBrand: (b) => dispatch(setSelectedBrand(b)),
  };
};

export default useSneakers;