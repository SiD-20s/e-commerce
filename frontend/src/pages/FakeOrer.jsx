import React, { useEffect, useRef, useState } from "react";
import FilterSidebar from "../components/Products/FilterSidebar";
import { FaFilter } from "react-icons/fa";

const CollectionPage = () => {
  const [products, setproducts] = useState([]);
  const sidebarRef = useRef(null);
  const [isSidebaropen, setisSidebaropen] = useState(false);

  const togglesidebar = () => {
    setisSidebaropen(!isSidebaropen);
  };

  const handleClickOutside = (e) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      setisSidebaropen(false);
    }
  };

  useEffect(() => {
    //add event listner for clicks
    document.addEventListener("mousedown",handleClickOutside);
    //clean event listner
    document.removeEventListener("mousedown",handleClickOutside);
  });

  useEffect(() => {
    setTimeout(() => {
      const fetchProducts = [
        {
          _id: 1,
          name: "Product 1",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=1",
            },
          ],
        },
        {
          _id: 5,
          name: "Product 2",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=2",
            },
          ],
        },
        {
          _id: 5,
          name: "Product 3",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=3",
            },
          ],
        },
        {
          _id: 5,
          name: "Product 4",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=4",
            },
          ],
        },
        {
          _id: 5,
          name: "Product 5",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=5",
            },
          ],
        },
        {
          _id: 6,
          name: "Product 6",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=6",
            },
          ],
        },
        {
          _id: 7,
          name: "Product 7",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=7",
            },
          ],
        },
        {
          _id: 8,
          name: "Product 8",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=8",
            },
          ],
        },
      ];
      setproducts(fetchProducts);
    }, 1000);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row">
      {/* mobile filter button*/}
      <button
        onClick={togglesidebar}
        className="lg:hidden border p-2 flex justify-center items-center"
      >
        <FaFilter className="mr-2" />
      </button>

      {/* filter sidebar */}
      <div
        ref={sidebarRef}
        className={`${isSidebaropen ? "translate-x-0 " : "-translate-x-full"}`}
      >
        <FilterSidebar />
      </div>
    </div>
  );
};

export default CollectionPage;
