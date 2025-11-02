import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaTrash, FaShoppingCart, FaArrowLeft } from "react-icons/fa";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Handmade Clay Earrings",
      price: 499,
      quantity: 1,
      image: "/images/earring1.jpg",
    },
    {
      id: 2,
      name: "Customized Wooden Frame",
      price: 899,
      quantity: 2,
      image: "/images/frame1.jpg",
    },
  ]);

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(item.quantity + delta, 1) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-pink-50 via-blue-50 to-indigo-100">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <FaShoppingCart className="text-pink-500 text-6xl mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-700 mb-2">
            Your Cart is Empty 🛒
          </h2>
          <p className="text-gray-500 mb-6">
            Explore amazing gifts and verified products from artisans.
          </p>
          <Link
            to="/categories"
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full hover:scale-105 transition-transform shadow-lg"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-indigo-50 py-16 px-4 sm:px-10 lg:px-20">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl font-extrabold text-center text-gray-800 mb-12"
      >
        Your Shopping Cart 🛍️
      </motion.h1>

      <div className="overflow-x-auto bg-white rounded-3xl shadow-xl p-6">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-gray-700">
              <th className="pb-3">Product</th>
              <th className="pb-3">Price</th>
              <th className="pb-3">Quantity</th>
              <th className="pb-3">Total</th>
              <th className="pb-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="border-b border-gray-100 hover:bg-pink-50 transition"
              >
                <td className="py-4 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-2xl object-cover shadow-md"
                  />
                  <span className="font-semibold text-gray-700">
                    {item.name}
                  </span>
                </td>
                <td className="py-4 text-gray-600 font-medium">
                  ₹{item.price}
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-2 py-1 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="px-3 text-gray-700 font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-2 py-1 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="py-4 font-semibold text-gray-700">
                  ₹{item.price * item.quantity}
                </td>
                <td className="py-4 text-center">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total Section */}
      <div className="max-w-xl ml-auto mt-12 bg-white p-8 rounded-3xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Cart Summary 💰
        </h2>
        <div className="flex justify-between text-gray-700 font-medium mb-3">
          <span>Subtotal:</span>
          <span>₹{total}</span>
        </div>
        <div className="flex justify-between text-gray-700 font-medium mb-6">
          <span>Shipping:</span>
          <span>₹49</span>
        </div>
        <div className="flex justify-between text-lg font-bold text-gray-800 mb-6">
          <span>Total:</span>
          <span>₹{total + 49}</span>
        </div>
        <button className="w-full py-3 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded-full font-semibold hover:scale-105 transition-transform shadow-lg">
          Proceed to Checkout
        </button>
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/categories"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-pink-500 transition font-medium"
        >
          <FaArrowLeft /> Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default Cart;
