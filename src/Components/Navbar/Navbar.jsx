
import React, { useState } from "react";
import "./Navbar.css";
import carticon from "../../assets/cart_icon.png";
import profileicon from "../../assets/whatsapp_icon.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="nav-container">
      <div className="nav-logo">
        <h2>@Laksh</h2>
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>

      <div className={`nav-lists ${menuOpen ? "open" : ""}`}>
        <Link to={"/"}><li>Shop</li></Link>
        <li>Onsale</li>
        <Link to="/newarrival"><li>Newarrivals</li></Link>
        <Link to="/tobsell"><li>Brands</li></Link>
      </div>

      <div className="nav-cart-profile">
        <input className="nav-input-search" placeholder="Search" type="text"/>
        <div>
          <Link to="/cart">
          <img src={carticon} alt="Cart" />
          </Link>
        </div>
        <div>
        <Link to="footer"> <img src={profileicon} alt="Profile" /></Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
