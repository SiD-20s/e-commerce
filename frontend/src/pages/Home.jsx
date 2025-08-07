import React from "react";
import Hero from "../components/Layout/Hero";
import GenderCollectionSelection from "../components/Products/GenderCollectionSelection";
import NewArrivals from "../components/Products/NewArrivals";
import ProductDetails from "../components/Products/ProductDetails";
import ProductGrid from "../components/Products/ProductGrid";
import FeatureCollection from "../components/Products/FeatureCollection";
import FeatureSection from "../components/Products/featureSection";

const placeholderProducts = [
  {
    _id: 5,
    name: "Product 1",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      }
    ],
  },
  {
    _id: 6,
    name: "Product 2",
    price: 100,
    images: [
      {
        url: "https://wallpapercave.com/wp/wp5609839.png",
      }
    ],
  },
  {
    _id: 7,
    name: "Product 3",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      }
    ],
  },
  {
    _id: 8,
    name: "Product 4",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      }
    ],
  },
  {
    _id: 8,
    name: "Product 4",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      }
    ],
  },
  {
    _id: 8,
    name: "Product 4",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      }
    ],
  },
  {
    _id: 8,
    name: "Product 4",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      }
    ],
  },
  {
    _id: 8,
    name: "Product 4",
    price: 100,
    images: [
      {
        url: "https://preview.redd.it/80jykz32log21.png?auto=webp&s=957313ed1130e125d3b40c4ef513aba837057f41",
      }
    ],
  },

];

const Home = () => {
  return (
    <div>
      <Hero />
      <GenderCollectionSelection />
      <NewArrivals />
      <h2 className="text-3xl text-center font-bold mb-4">Best Seller</h2>
      <ProductDetails />

      <div className="container mx-auto">
        <h2 className=" text-3xl text-center font-bold mb-4">
          Top Wears for women
        </h2>
        <ProductGrid products={placeholderProducts} />
      </div>

      <FeatureCollection />
      <FeatureSection />
    </div>
  );
};

export default Home;
