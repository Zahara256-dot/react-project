import React from "react";

function Header({ cartCount }) {
  return (
    <header className="flex justify-between items-center bg-blue-600 text-white px-6 py-3 rounded-lg shadow">
      <h1 className="text-2xl font-bold">My Store</h1>
      <div className="font-semibold">🛒 {cartCount} items</div>
    </header>
  );
}

export default Header;
