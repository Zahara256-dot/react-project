import React from "react";

function Cart({ cart, removeFromCart }) {
  return (
    <div className="flex-1 border border-gray-200 rounded-lg p-4 bg-gray-100 shadow">
      <h2 className="text-lg font-bold mb-3">Shopping Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">No items in cart</p>
      ) : (
        <ul className="space-y-2">
          {cart.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-white p-2 rounded shadow-sm"
            >
              <span className="text-sm truncate w-40">{item.title}</span>
              <span className="text-blue-600 font-bold">${item.price}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="ml-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
