import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to load product");
        setLoading(false);
      });
  }, [id]);

  const increaseQty = () => {
    setQuantity((q) => q + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  const handleAddToCart = () => {
    const alreadyInCart = cart.find((item) => item.id === product.id);

    if (alreadyInCart) {
      toast.info("Product already in cart");
      return;
    }

    addToCart({ ...product, quantity });
    toast.success("Product added to cart");
  };

  if (loading) {
    return (
      <div className="pt-28 min-h-screen flex justify-center items-center text-slate-600">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-28 min-h-screen flex justify-center items-center">
        Product not found
      </div>
    );
  }

  return (
    <div className="pt-28 min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto px-6 pb-20">

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-indigo-600 mb-6 hover:underline"
        >
          ← Back to products
        </button>

        <div className="bg-white rounded-xl shadow-sm p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Image */}
          <div className="flex justify-center items-center">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-[360px] object-contain"
            />
          </div>

          {/* Details */}
          <div>
            <p className="text-sm text-slate-500 mb-2 capitalize">
              {product.category}
            </p>

            <h1 className="text-2xl font-semibold text-slate-900 mb-4">
              {product.title}
            </h1>

            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {product.description}
            </p>

            <div className="text-3xl font-bold text-slate-900 mb-6">
              ${product.price}
            </div>

            {/* Quantity Control */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm text-slate-600">Quantity:</span>

              <div className="flex items-center border rounded-md overflow-hidden">
                <button
                  onClick={decreaseQty}
                  className="px-4 py-2 text-lg hover:bg-slate-100"
                >
                  −
                </button>

                <span className="px-4 py-2 text-sm font-medium">
                  {quantity}
                </span>

                <button
                  onClick={increaseQty}
                  className="px-4 py-2 text-lg hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="bg-indigo-700 text-white px-6 py-3 rounded-md hover:bg-indigo-800 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
