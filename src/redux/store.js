import { configureStore } from "@reduxjs/toolkit";
import sneakersReducer from "./slices/sneakersSlice";
import cartReducer from "./slices/cartSlice";
import favoritesReducer from "./slices/favoritesSlice";

// Загружаем сохранённые данные
const loadState = () => {
  try {
    const cart = localStorage.getItem("cart");
    const favorites = localStorage.getItem("favorites");
    return {
      cart: cart ? JSON.parse(cart) : { items: [] },
      favorites: favorites ? JSON.parse(favorites) : { items: [] },
    };
  } catch {
    return undefined;
  }
};

// Сохраняем данные
const saveState = (state) => {
  try {
    localStorage.setItem("cart", JSON.stringify(state.cart));
    localStorage.setItem("favorites", JSON.stringify(state.favorites));
  } catch {}
};

const store = configureStore({
  reducer: {
    sneakers: sneakersReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
  },
  preloadedState: loadState(),
});

// Подписываемся на изменения
store.subscribe(() => saveState(store.getState()));

export default store;