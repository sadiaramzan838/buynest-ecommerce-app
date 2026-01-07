import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-slate-900 hover:text-indigo-700 transition"
        >
          BuyNest
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8 font-medium text-slate-700">
          <Link
            to="/"
            className="hover:text-indigo-700 transition duration-200"
          >
            Home
          </Link>
          <Link
            to="/products"
            className="hover:text-indigo-700 transition duration-200"
          >
            Products
          </Link>
          <Link
            to="/cart"
            className="relative hover:text-indigo-700 transition duration-200"
          >
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
