import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const NewArrivals = () => {
  const scrollRef = useRef(null);
  const [isDragging, setisDragging] = useState(false);
  const [startX, setstartX] = useState(0);
  const [scrollLeft, setscrollLeft] = useState(false);
  const [canscrollRight, setcanscrollRight] = useState(true);
  const [canscrollLeft, setcanscrollLeft] = useState(false);

  const newarrivals = [
    {
      _id: "1",
      name: "Stylish jacket",
      price: 120,
      image: [
        {
          url: "https://wallpapercave.com/wp/wp5609839.png",
          altText: "Stylish jacket",
        },
      ],
    },
    {
      _id: "2",
      name: "Stylish jacket",
      price: 120,
      image: [
        {
          url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
          altText: "Stylish jacket",
        },
      ],
    },
    {
      _id: "3",
      name: "Stylish jacket",
      price: 120,
      image: [
        {
          url: "https://th.bing.com/th/id/OIP.j-PFTFRhYpL7U6mufKXRjwHaHa?w=186&h=186&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
          altText: "Stylish jacket",
        },
      ],
    },
    {
      _id: "4",
      name: "Stylish jacket",
      price: 120,
      image: [
        {
          url: "https://th.bing.com/th/id/OIP.Z5jodtzRX8un4KnQ6qX40wHaHa?rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3",
          altText: "Stylish jacket",
        },
      ],
    },
    {
      _id: "5",
      name: "Stylish jacket",
      price: 120,
      image: [
        {
          url: "https://th.bing.com/th/id/OIP.Z5jodtzRX8un4KnQ6qX40wHaHa?rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3",
          altText: "Stylish jacket",
        },
      ],
    },
    {
      _id: "6",
      name: "Stylish jacket",
      price: 120,
      image: [
        {
          url: "https://th.bing.com/th/id/OIP.Z5jodtzRX8un4KnQ6qX40wHaHa?rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3",
          altText: "Stylish jacket",
        },
      ],
    },
    {
      _id: "7",
      name: "Stylish jacket",
      price: 120,
      image: [
        {
          url: "https://th.bing.com/th/id/OIP.Z5jodtzRX8un4KnQ6qX40wHaHa?rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3",
          altText: "Stylish jacket",
        },
      ],
    },
  ];

  const handleMouseDown = (e) => {
    setisDragging(true);
    setstartX(e.pageX - scrollRef.current.offsetLeft);
    setscrollLeft(scrollRef.current.scrollLeft);
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = x - startX;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  }

  const handleMouseUpOrLeave = (e) => {
    setisDragging(false);
  }

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    const scrollAmount = direction === "left" ? -300 : 300;

    scrollRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth", // fix typo: was 'behaviour'
    });
  };

  //update scroll buttons
  const updateScrollButtons = () => {
    const container = scrollRef.current;

    if (container) {
      const leftScroll = container.scrollLeft;
      const rightscrollable =
        container.scrollWidth > leftScroll + container.clientWidth;

      setcanscrollRight(rightscrollable);
      setcanscrollLeft(leftScroll > 0);
    }
    
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.addEventListener("scroll", updateScrollButtons);
      updateScrollButtons();
      return () => container.removeEventListener("scroll", updateScrollButtons)
    }
  }, []);

  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto text-center mb-16 relative">
        <h2 className="text-3xl font-bold mb-4">Explore New Arrivals</h2>
        <p className="text-lg text-gray-600 mb-8">
          Discover the latest styles straight off the runway, freshly added to
          keep your wardrobe on the cutting edge of fashion.
        </p>

        {/* scroll buttons */}
        <div className="absolute right-0 bottom-[-55px] flex space-x-2">
          <button
            onClick={() => scroll("left")}
            disabled={!canscrollLeft}
            className={`p-2 rounded border ${
              canscrollLeft
                ? "bg-white text-black"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            } `}
          >
            <FiChevronLeft className="text-2xl" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canscrollRight}
            className={`p-2 rounded border ${
              canscrollRight
                ? "bg-white text-black"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            } `}
          >
            <FiChevronRight className="text-2xl" />
          </button>
        </div>
      </div>

      {/* scrollable content */}
      <div
        ref={scrollRef}
        className={`container mx-auto overflow-x-scroll flex space-x-6 relative ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUpOrLeave}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUpOrLeave}
      >
        {newarrivals.map((product) => (
          <div
            key={product._id}
            className="min-w-[100%] sm:min-w-[50%] lg:min-w-[30%] relative"
          >
            <img
              className="w-full h-[500px] object-cover rounded-lg"
              src={product.image[0]?.url}
              alt={product.image[0]?.altText || product.name}
              draggable="false"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 backdrop-blur-md text-white p-4 rounded-b-lg">
              <Link to={`/product/${product._id}`} className="block">
                <h4 className="font-medium">{product.name}</h4>
                <p className="mt-1">${product.price}</p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
