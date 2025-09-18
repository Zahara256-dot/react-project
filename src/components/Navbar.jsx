import React, { useState } from "react";

function Navbar({ cartCount }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 shadow rounded-lg mb-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">My Store</h1>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 items-center">
          <a href="#" className="hover:text-gray-200">Home</a>
          <a href="#" className="hover:text-gray-200">Products</a>
          <a href="#" className="hover:text-gray-200">About</a>
          <div className="font-semibold">🛒 {cartCount} items</div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="mt-3 flex flex-col gap-3 md:hidden">
          <a href="#" className="hover:text-gray-200">Home</a>
          <a href="#" className="hover:text-gray-200">Products</a>
          <a href="#" className="hover:text-gray-200">About</a>
          <div className="font-semibold">🛒 {cartCount} items</div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
