import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    category: "",
    gender: "",
    color: "",
    size: [],
    material: [],
    brand: [],
    minprice: 0,
    maxprice: 100,
  });

  const [priceRange, setpriceRange] = useState([0, 100]);

  const categories = ["Top wear", "Bottom Wear"];
  const colors = [
    "Red",
    "Blue",
    "Black",
    "Yellow",
    "White",
    "Orange",
    "Navy",
    "Pink",
    "Gray",
  ];
  const sizes = ["XS", "S", "M", "L", "XL"];
  const materials = [
    "Cotton",
    "Wool",
    "Denim",
    "Polyster",
    "Silk",
    "Linen",
    "Viscose",
    "Fleece",
  ];
  const brands = [
    "Urban threads",
    "Modern fit",
    "Street style",
    "Beack Breeze",
    "Fashionista",
    "ChicStyle",
  ];
  const genders = ["Men", "Women"];

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    setFilters({
      category: params.category || "",
      gender: params.gender || "",
      color: params.color || "",
      size: params.size ? params.size.split(",") : [],
      material: params.material ? params.material.split(",") : [],
      brand: params.brand ? params.brand.split(",") : [],
      minprice: Number(params.minprice) || 0,
      maxprice: Number(params.maxprice) || 100,
    });
    setpriceRange([0, Number(params.maxprice) || 100]);
  }, [searchParams]);

  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;
    let newFilters = { ...filters };

    if (type === "checkbox") {
      if (checked) {
        newFilters[name] = [...(newFilters[name] || []), value];
      } else {
        newFilters[name] = newFilters[name].filter((item) => item !== value);
      }
    } else {
      newFilters[name] = value;
    }

    setFilters(newFilters);
    console.log("Updated filters:", newFilters);
    updateURLParams(newFilters);
  };

  const handleColorClick = (color) => {
    const newFilters = { ...filters, color };
    setFilters(newFilters);
    console.log("Color changed:", newFilters);
    updateURLParams(newFilters);
  };

  const updateURLParams = (newFilters) => {
    const params = new URLSearchParams();
    Object.keys(newFilters).forEach((key) => {
      if (Array.isArray(newFilters[key]) && newFilters[key].length > 0) {
        params.set(key, newFilters[key].join(","));
      } else if (newFilters[key] !== "" && newFilters[key] !== 0) {
        params.set(key, newFilters[key]);
      }
    });
    setSearchParams(params);
    navigate(`?${params.toString()}`);
  };

  return (
    <div className="p-4 w-full lg:w-64">
      <h3 className="text-xl font-semibold text-gray-700 mb-5">Filters</h3>

      {/* Category */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Category
        </label>
        {categories.map((category) => (
          <label
            key={category}
            className="flex items-center mb-1 text-sm text-gray-700"
          >
            <input
              type="radio"
              name="category"
              value={category}
              checked={filters.category === category}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />
            {category}
          </label>
        ))}
      </div>

      {/* Gender */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Gender
        </label>
        {genders.map((gender) => (
          <label
            key={gender}
            className="flex items-center mb-1 text-sm text-gray-700"
          >
            <input
              type="radio"
              name="gender"
              value={gender}
              checked={filters.gender === gender}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />
            {gender}
          </label>
        ))}
      </div>

      {/* Color Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Color
        </label>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => handleColorClick(color)}
              className={`w-8 h-8 rounded-full border-2 ${
                filters.color === color ? "border-black" : "border-gray-300"
              }`}
              style={{ backgroundColor: color.toLowerCase() }}
              title={color}
            ></button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Size
        </label>
        <div className="flex flex-wrap gap-3">
          {sizes.map((size) => (
            <label
              key={size}
              className="flex items-center text-sm text-gray-700"
            >
              <input
                type="checkbox"
                name="size"
                value={size}
                checked={filters.size.includes(size)}
                onChange={handleFilterChange}
                className="mr-2 h-4 w-4"
              />
              {size}
            </label>
          ))}
        </div>
      </div>

      {/* Material */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Material
        </label>
        {materials.map((material) => (
          <label
            key={material}
            className="flex items-center text-sm text-gray-700"
          >
            <input
              type="checkbox"
              name="material"
              value={material}
              checked={filters.material.includes(material)}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />
            {material}
          </label>
        ))}
      </div>

      {/* Brand */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Brand
        </label>
        {brands.map((brand) => (
          <label
            key={brand}
            className="flex items-center text-sm text-gray-700"
          >
            <input
              type="checkbox"
              name="brand"
              value={brand}
              checked={filters.brand.includes(brand)}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />
            {brand}
          </label>
        ))}
      </div>

      {/* Price */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Price Range
        </label>
        <div className="flex justify-between text-sm text-gray-700 mb-2">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={priceRange[1]}
          onChange={(e) => {
            const newMax = parseInt(e.target.value);
            setpriceRange([0, newMax]);
            const updated = { ...filters, minprice: 0, maxprice: newMax };
            setFilters(updated);
            console.log("Price changed:", updated);
            updateURLParams(updated);
          }}
          className="w-full accent-blue-600"
        />
      </div>
    </div>
  );
};

export default FilterSidebar;


