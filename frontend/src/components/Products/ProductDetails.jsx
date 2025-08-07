import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import ProductGrid from "./ProductGrid";

const selectedProduct = {
  name: "Stylish Jeans",
  price: 120,
  originalPrice: 150,
  description: "This is a stylish jacket perfect for any occasion",
  brand: "FashionBrand",
  material: "Leather",
  sizes: ["XS", "S", "L", "XL"],
  colors: ["yellow", "blue"],
  images: [
    {
      url: "https://wallpapercave.com/wp/wp5609839.png",
      alttext: "Stylish Jacket 1",
    },
    {
      url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      alttext: "Stylish Jacket 2",
    },
  ],
};

const similarProducts = [
  {
    _id: 1,
    name: "Product 1",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      },
    ],
  },
  {
    _id: 2,
    name: "Product 2",
    price: 100,
    images: [
      {
        url: "https://wallpapercave.com/wp/wp5609839.png",
      },
    ],
  },
  {
    _id: 3,
    name: "Product 3",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      },
    ],
  },
  {
    _id: 4,
    name: "Product 4",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      },
    ],
  },
];

const ProductDetails = () => {
  const [mainImage, setmainImage] = useState("");
  const [selectedSize, setselectedSize] = useState("");
  const [selectedColor, setselectedColor] = useState("");
  const [quantity, setquantity] = useState(1);
  const [isButtonDisabled, setisButtonDisabled] = useState(false);

  useEffect(() => {
    if (selectedProduct?.images?.length > 0) {
      setmainImage(selectedProduct.images[0].url);
    }
  }, []);

  const handleQuantitychange = (action) => {
    if (action === "plus") setquantity((prev) => prev + 1);
    if (action === "Minus" && quantity > 1) setquantity((prev) => prev - 1);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select a size and color before adding to cart.", {
        duration: 1000,
      });
      return;
    }
    setisButtonDisabled(true);
    setTimeout(() => {
      toast.success("Product added to cart!", {
        duration: 1000,
      });
      setisButtonDisabled(false);
    }, 500);
  };

  return (
    <div className="px-4">
      {/* Product Details Section */}
      <div className="max-w-5xl mx-auto bg-white p-6 md:p-10 rounded-lg shadow">
        <div className="flex flex-col md:flex-row">
          {/* Thumbnail Images */}
          <div className="hidden md:flex flex-col space-y-4 mr-6">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.alttext || `thumbnail ${index}`}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${
                  mainImage === image.url
                    ? "border-black"
                    : "border-gray-300"
                }`}
                onClick={() => setmainImage(image.url)}
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="md:w-1/2">
            <img
              src={mainImage}
              alt="Main Product"
              className="w-full h-auto rounded-lg object-cover mb-4"
            />
          </div>

          {/* Product Info */}
          <div className="md:w-1/2 md:ml-10">
            <h1 className="text-2xl font-semibold mb-2">
              {selectedProduct.name}
            </h1>
            <p className="text-xs text-gray-600 line-through">
              {selectedProduct.originalPrice &&
                `$${selectedProduct.originalPrice}`}
            </p>
            <p className="text-lg text-gray-800 mb-2">
              ${selectedProduct.price}
            </p>
            <p className="text-sm text-gray-600 mb-3">
              {selectedProduct.description}
            </p>

            {/* Color Options */}
            <div className="mb-3">
              <p className="text-sm text-gray-700">Color:</p>
              <div className="flex gap-2 mt-1">
                {selectedProduct.colors.map((color) => (
                  <button
                    key={color}
                    className={`w-6 h-6 rounded-full border-2 ${
                      selectedColor === color
                        ? "border-black ring-2 ring-offset-2 ring-gray-300"
                        : "border-gray-300"
                    }`}
                    style={{
                      backgroundColor: color.toLowerCase(),
                      filter: "brightness(0.8)",
                    }}
                    onClick={() => setselectedColor(color)}
                  />
                ))}
              </div>
            </div>

            {/* Size Options */}
            <div className="mb-3">
              <p className="text-sm text-gray-700">Size:</p>
              <div className="flex gap-2 mt-1">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setselectedSize(size)}
                    className={`px-2 py-1 text-sm rounded border ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : "text-gray-700"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm text-gray-700">Quantity:</p>
              <div className="flex items-center gap-4 mt-2">
                <button
                  onClick={() => handleQuantitychange("Minus")}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  -
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() => handleQuantitychange("plus")}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={isButtonDisabled}
              className={`w-full py-2 rounded text-white text-sm ${
                isButtonDisabled
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-black hover:bg-gray-900"
              }`}
            >
              {isButtonDisabled ? "Adding..." : "ADD TO CART"}
            </button>

            {/* Characteristics */}
            <div className="mt-6">
              <h3 className="text-lg font-bold mb-3">Characteristics</h3>
              <table className="text-sm text-gray-600 w-full">
                <tbody>
                  <tr>
                    <td className="py-1">Brand</td>
                    <td className="py-1">{selectedProduct.brand}</td>
                  </tr>
                  <tr>
                    <td className="py-1">Material</td>
                    <td className="py-1">{selectedProduct.material}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products Section */}
      <div className="max-w-6xl mx-auto mt-16">
        <h2 className="text-2xl font-medium mb-6 text-center">
          You May Also Like
        </h2>
        <ProductGrid products={similarProducts} />
      </div>
    </div>
  );
};

export default ProductDetails;

