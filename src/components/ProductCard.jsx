import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain mb-3"
      />
      <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.title}</h3>
      <p className="text-blue-600 font-bold mb-2">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
