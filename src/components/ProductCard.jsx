import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-slate-200 p-4">

      {/* Image */}
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-full object-contain mb-4 hover:scale-105 transition"
        />
      </Link>

      {/* Title */}
      <h3 className="text-sm font-medium text-slate-800 line-clamp-2 mb-2">
        {product.title}
      </h3>

      {/* Rating */}
     <div className="relative">
<div className="absolute top-2 right-2 flex items-center gap-1 text-yellow-500 text-sm">
  <FaStar />
  <span className="text-slate-600">
    {product.rating?.rate}
  </span>
</div>
</div>

      {/* Price */}
      <p className="text-lg font-semibold text-slate-900 mb-4">
        ${product.price}
      </p>

      {/* Buttons */}
      <div className="mt-auto flex gap-2">
        {/* Add to Cart */}
        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-indigo-700 text-white text-sm py-2 rounded-md hover:bg-indigo-800 transition"
        >
          Add to Cart
        </button>

        {/* Details */}
        <Link
          to={`/products/${product.id}`}
          className="flex-1 text-center border border-slate-300 text-slate-700 text-sm py-2 rounded-md hover:bg-slate-100 transition"
        >
          Details
        </Link>
      </div>
    </div>
  );
}
