import React from "react";

const Header = ({ search, setSearch, onLogout }) => {
  return (
    <div className="header">
      <div className="header-left">
        <h2>Product Listing App</h2>
      </div>

      <div className="header-center">
        <input
          type="text"
          placeholder="Search mobiles, laptops, accessories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="header-right">
        <button className="cart-btn">Add to Cart</button>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;
