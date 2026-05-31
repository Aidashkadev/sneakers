import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaUserShield } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const cartItems = useSelector((state) => state.cart.items);
  const favItems = useSelector((state) => state.favorites.items);
  const totalQty = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        SNEAKER<span>STORE</span>
      </Link>

      <div className="navbar-links">
        <Link 
          to="/" 
          className={location.pathname === "/" ? "active" : ""}
        >
          Home
        </Link>
        
        <Link 
          to="/catalog" 
          className={location.pathname === "/catalog" ? "active" : ""}
        >
          Shop
        </Link>

        <Link 
          to="/favorites" 
          className={location.pathname === "/favorites" ? "active" : ""}
        >
          ♡ {favItems.length > 0 && <span className="badge">{favItems.length}</span>}
        </Link>

        <Link 
          to="/cart" 
          className={location.pathname === "/cart" ? "active" : ""}
        >
          Cart {totalQty > 0 && <span className="badge">{totalQty}</span>}
        </Link>

        {/* Админ панель */}
        <Link 
          to="/admin" 
          className={location.pathname === "/admin" ? "active" : ""}
        >
          <FaUserShield /> Admin
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;