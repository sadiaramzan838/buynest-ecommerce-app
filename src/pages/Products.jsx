import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const { addToCart } = useCart();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(console.error);
  }, []);

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || p.category === category;
    return matchSearch && matchCategory;
  });

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const displayedProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <div className="pt-24 min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-6 pb-20">

        <div className="mb-1">
          <h1 className="ml-24 text-xl md:text-2xl font-semibold text-slate-900">
            All Products
          </h1>
        </div>

     <div className="mb-10 flex flex-col md:flex-row gap-3 items-stretch md:items-center">

  {/* Search */}
  <input
    type="text"
    placeholder="Search products..."
    className="
      border border-slate-300 bg-white
      px-4 py-2 rounded-md
      w-full md:w-[70%]
      focus:outline-none focus:ring-2 focus:ring-indigo-500
      text-sm
      md:ml-24
    "
    value={search}
    onChange={(e) => {
      setSearch(e.target.value);
      setCurrentPage(1);
    }}
  />

  {/* Category */}
  <select
    className="
      border border-slate-300 bg-white
      px-3 py-2 rounded-md
      w-full md:w-[12%]
      text-sm
      focus:outline-none focus:ring-2 focus:ring-indigo-500
    "
    value={category}
    onChange={(e) => {
      setCategory(e.target.value);
      setCurrentPage(1);
    }}
  >
    {categories.map((cat) => (
      <option key={cat} value={cat}>
        {cat.charAt(0).toUpperCase() + cat.slice(1)}
      </option>
    ))}
  </select>

</div>


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-slate-200 rounded-lg hover:shadow-md transition"
            >
              <ProductCard product={product} addToCart={addToCart} />
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center gap-1.5 mt-12 mb-10 flex-wrap">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-3 py-1.5 text-sm rounded-md border border-slate-300 text-slate-600 disabled:opacity-40"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1.5 text-sm rounded-md border transition ${
                  currentPage === i + 1
                    ? "bg-indigo-700 text-white border-indigo-700"
                    : "border-slate-300 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-3 py-1.5 text-sm rounded-md border border-slate-300 text-slate-600 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
