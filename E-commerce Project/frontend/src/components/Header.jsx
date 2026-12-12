import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaUser, FaHeart, FaShoppingCart, FaChevronDown } from "react-icons/fa";
import "./ui/Header.css";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Collection", path: "/collections" },
  { label: "Catalog", path: "/catalog" },
  { label: "Sale", path: "/sale" },
  { label: "Blog", path: "/blog" },
  { label: "About Us", path: "/aboutUs" },
];

export default function Header({ cartCount = 0 }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/catalog?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="site-header">
      {/* Top bar */}
      <div className="top-bar d-flex justify-content-between align-items-center">
        <span className="top-text">Order online or call us (1800) 000 8808</span>

        <div className="top-right d-flex align-items-center">
          <Link to="/account" className="top-text top-link" aria-label="Account">
            <FaUser size={11} />
          </Link>
          <Link to="/wishlist" className="top-text top-link ms-3 d-flex align-items-center">
            <FaHeart size={11} className="me-1" />
            Wishlist
          </Link>
          <button type="button" className="top-text top-link currency-btn d-flex align-items-center">
            USD <FaChevronDown size={9} className="ms-1" />
          </button>
        </div>
      </div>

      {/* Logo + search + cart */}
      <div className="main-row d-flex align-items-center">
        <Link to="/" className="logo-mark" aria-label="Home">
          <span className="logo-ring" />
        </Link>

        <form className="search-form d-flex flex-grow-1" onSubmit={handleSearch}>
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn search-btn">
            Search
          </button>
        </form>

        <Link to="/cart" className="cart-link d-flex align-items-center">
          <FaShoppingCart size={13} className="me-1" />
          <strong>My Cart:</strong>
          <span className="cart-count">{cartCount} item(s)</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav>
        <ul className="main-nav d-flex justify-content-between">
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `main-nav-link ${isActive ? "active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}