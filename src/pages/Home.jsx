import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { motion, AnimatePresence } from "framer-motion";

const headings = [
  "Welcome to BuyNest",
  "Smart Shopping Starts Here",
  "Discover Deals You’ll Love",
];

export default function Home() {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % headings.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=8")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(console.error);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-slate-100">

      <section className="max-w-7xl mx-auto px-6 py-14 text-center">
        <AnimatePresence mode="wait">
          <motion.h1
            key={index}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="text-3xl md:text-4xl font-semibold text-slate-900 mb-3"
          >
            {headings[index]}
          </motion.h1>
        </AnimatePresence>

        <p className="text-slate-600 mb-6 text-base md:text-lg max-w-xl mx-auto">
          Quality products, fair prices, and a smooth shopping experience.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="bg-indigo-700 text-white px-6 py-2.5 rounded-md hover:bg-indigo-800 transition"
        >
          Shop Now
        </button>
      </section>

      {/* ===== PRODUCTS ===== */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-8 text-center">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-slate-200 rounded-lg hover:shadow-md transition"
            >
              <ProductCard
                product={product}
                addToCart={addToCart}
              />
            </div>
          ))}
        </div>
      </section>

   <section className="py-20 bg-slate-100"> 
  <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row justify-between items-center gap-6 rounded-3xl shadow-md bg-gray-300">  {/* container gray + rounded */}
    <div>
      <h2 className="text-2xl font-semibold text-slate-900 mb-2">
        Shopping made easy
      </h2>
      <p className="text-slate-600">
        Secure payments, fast delivery, and easy returns.
      </p>
    </div>

    <button
      onClick={() => navigate("/products")}
      className="bg-indigo-700 text-white px-6 py-3 rounded-full hover:bg-indigo-800 transition transform hover:scale-105"
    >
      Start Shopping
    </button>
  </div>
</section>

    </div>
  );
}
