import React, { useEffect, useRef, useState } from "react";
import FilterSidebar from "../components/Products/FilterSidebar";
import { FaFilter } from "react-icons/fa";
import SortOption from "../components/Products/SortOption";
import { Link } from "react-router-dom";

const CollectionPage = () => {
  const [products, setproducts] = useState([]);
  const sidebarRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleClickOutside = (e) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setTimeout(() => {
      const fetchProducts = Array.from({ length: 8 }, (_, i) => ({
        _id: i + 1,
        name: `Product ${i + 1}`,
        price: 100,
        images: [{ url: `https://picsum.photos/500/500?random=${i + 1}` }],
      }));
      setproducts(fetchProducts);
    }, 1000);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row">
      {/* Mobile filter toggle */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden border p-2 m-4 flex items-center gap-2 bg-gray-100 rounded"
      >
        <FaFilter /> Filters
      </button>

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`
          fixed top-0 left-0 h-full bg-white z-40 transform transition-transform duration-300 w-64 p-4 overflow-y-auto
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative lg:translate-x-0 lg:block lg:shadow-none
        `}
      >
        <FilterSidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 p-4">
        <h1 className="text-2xl font-bold mb-4">All Collections</h1>
        <SortOption />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {products.map((product) => (
            <Link
              to={`/product/${product._id}`}
              key={product._id}
              className="border p-3 rounded shadow-sm hover:shadow-md transition block"
            >
              <img
                src={product.images[0].url}
                alt={product.name}
                className="w-full h-40 object-cover rounded"
              />
              <h2 className="mt-2 font-medium">{product.name}</h2>
              <p className="text-gray-600">${product.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollectionPage;
