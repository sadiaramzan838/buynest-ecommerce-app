import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12">
      
      {/* ===== TOP SECTION ===== */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo & Info */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-4">BuyNest</h2>
          <p className="text-slate-400 text-sm">
            Premium products, reliable delivery, and hassle-free returns.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-indigo-500 transition">Home</Link></li>
            <li><Link to="/products" className="hover:text-indigo-500 transition">Products</Link></li>
            <li><Link to="/cart" className="hover:text-indigo-500 transition">Cart</Link></li>
            <li><Link to="/about" className="hover:text-indigo-500 transition">About Us</Link></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-white font-semibold mb-4">Customer Service</h3>
          <ul className="space-y-2">
            <li><Link to="/faq" className="hover:text-indigo-500 transition">FAQ</Link></li>
            <li><Link to="/returns" className="hover:text-indigo-500 transition">Returns</Link></li>
            <li><Link to="/shipping" className="hover:text-indigo-500 transition">Shipping</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-500 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4 text-lg">
            <a href="#" className="hover:text-indigo-500 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-indigo-500 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-indigo-500 transition"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* ===== NEWSLETTER SECTION ===== */}
      <div className="max-w-7xl mx-auto px-6 mt-12 py-8 bg-slate-800 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white font-semibold">Subscribe to our newsletter</p>
        <div className="flex gap-2 w-full md:w-auto">
          <input
            type="email"
            placeholder="buynest456@gmail.com"
            className="px-4 py-2 rounded-l-md w-full md:w-50 focus:outline-none"
          />
          <button className="bg-gray-500 text-white px-4 py-1 rounded-r hover:bg-gray-700 transition">
            Subscribe
          </button>
        </div>
      </div>

      {/* ===== BOTTOM SECTION ===== */}
    <div className="border-t border-slate-700 mt-12 pt-6 pb-4 max-w-7xl mx-auto px-6 text-center text-sm text-slate-400 font-medium">
  &copy; {new Date().getFullYear()} <span className="text-white font-semibold">BuyNest</span>. All rights reserved.
</div>


    </footer>
  );
}
