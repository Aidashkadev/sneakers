import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, increaseQty, decreaseQty, clearCart } from "../redux/slices/cartSlice";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.cart);
  const total = items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleCheckout = () => {
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.address) {
      alert("Заполните все поля!");
      return;
    }
    setSubmitted(true);
    dispatch(clearCart());
  };

  if (submitted) {
    return (
      <div className="cart-empty">
        <h2>✅ Заказ оформлен!</h2>
        <p>Спасибо, {form.name}! Мы свяжемся с Вами по номеру {form.phone}.</p>
        <button onClick={() => navigate("/catalog")}>Продолжить покупки</button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Корзина пустая 🛒</h2>
        <p>Добавь кроссовки которые тебе нравятся!</p>
        <button onClick={() => navigate("/catalog")}>Перейти в каталог</button>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h1>КОРЗИНА</h1>
        <button className="clear-btn" onClick={() => dispatch(clearCart())}>
          Очистить всё
        </button>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <span className="cart-item-brand">{item.brand}</span>
                <h3>{item.name}</h3>
                <p>{Number(item.price).toLocaleString()} сом</p>
              </div>
              <div className="qty-control">
                <button onClick={() => dispatch(decreaseQty(item.id))}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
              </div>
              <span className="cart-item-total">
                {(Number(item.price) * item.quantity).toLocaleString()} сом
              </span>
              <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.id))}>✕</button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Итого</h2>
          <div className="summary-row">
            <span>Товаров:</span>
            <span>{items.reduce((s, i) => s + i.quantity, 0)}</span>
          </div>
          <div className="summary-row total">
            <span>Сумма:</span>
            <span>{total.toLocaleString()} сом</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Оформить заказ
          </button>
        </div>
      </div>

      {/* Модальное окно оформления заказа */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Оформление заказа</h2>
            <p className="modal-total">Сумма: <strong>{total.toLocaleString()} сом</strong></p>

            <input
              type="text"
              placeholder="Ваше имя"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="tel"
              placeholder="Номер телефона"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <input
              type="text"
              placeholder="Адрес доставки"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />

            <div className="modal-buttons">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Отмена</button>
              <button className="confirm-btn" onClick={handleSubmit}>Подтвердить</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;