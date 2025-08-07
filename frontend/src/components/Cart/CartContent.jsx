import React from "react";
import {RiDeleteBin3Line} from "react-icons/ri"

const CartContent = () => {
  const cartProducts = [
    {
      productId: 1,
      name: "T-shirt",
      size: "M",
      color: "Red",
      quantity: 2,
      price: 499,
      image: "https://cdn.techmadeplain.com/img/2014/300x200.png",
    },
    {
      productId: 2,
      name: "Geans",
      size: "L",
      color: "Blue",
      quantity: 1,
      price: 799,
      image: "https://cdn.techmadeplain.com/img/2014/300x200.png",
    },
  ];

  return (
    <div>
      {cartProducts.map((products, index) => (
        <div
          key={index}
          className="flex items-start justify-between py-4 border-b"
        >
          <div className="flex items-start">
            <img 
                src={products.image} 
                alt={products.name} 
                className="w-20 h-24 object-cover mr-4 rounded" 
            />
            <div>
                <h3> {products.name} </h3>
                <p className="text-sm text-gray-500"> 
                    size: {products.size} | color: {products.color}
                </p>
                <div> 
                    <button className="border rounded px-2 py-1 text-xl font-medium">+</button>
                    <span className="mx-4">{products.quantity}</span>
                    <button className="border rounded px-2 py-1 text-xl font-medium">-</button>
                </div>
            </div>
          </div>

          <div>
            <p>$ {products.price}</p>
            <button>
                <RiDeleteBin3Line className="h-6 w-6 mt-2 text-red-600"/>
            </button>
          </div>
        </div>
      ))}
    </div>
  )
};

export default CartContent;
