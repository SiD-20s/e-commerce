import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyorderPage = () => {
  const [orders, setorders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // simulate fetching orders
    setTimeout(() => {
      const mockOrders = [
        {
          _id: "12345",
          createdat: new Date(),
          shippingaddress: { city: "New York", country: "USA" },
          orderItem: [
            {
              name: "Product 1",
              image: "https://picsum.photos/500/500?random=1",
            },
          ],
          totalPrice: 100,
          isPaid: true,
        },
        {
          _id: "6789",
          createdat: new Date(),
          shippingaddress: { city: "New York", country: "USA" },
          orderItem: [
            {
              name: "Product 2",
              image: "https://picsum.photos/500/500?random=2",
            },
          ],
          totalPrice: 100,
          isPaid: true,
        },
      ];
      setorders(mockOrders);
    }, 1000);
  }, []);

  const handleRowClick = (orderId) => {
    navigate(`/order/${orderId}`)
  };


  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-6">My Orders</h2>

      {/* Horizontal scroll only on < lg screens */}
      <div className="lg:overflow-visible overflow-x-auto">
        <table className="min-w-[800px] lg:min-w-full text-left text-gray-500">
          <thead className="bg-gray-100 text-xs uppercase text-gray-700">
            <tr>
              <th className="py-2 px-4">Image</th>
              <th className="py-2 px-4">Order</th>
              <th className="py-2 px-4">Created</th>
              <th className="py-2 px-4">Shipping Address</th>
              <th className="py-2 px-4">Items</th>
              <th className="py-2 px-4">Price</th>
              <th className="py-2 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr
                  key={order._id}
                  onClick={() => handleRowClick(order._id)}
                  className="border-b hover:border-gray-50 cursor-pointer"
                >
                  <td className="py-2 px-4">
                    <img
                      src={order.orderItem[0].image}
                      alt={order.orderItem[0].name}
                      className="w-10 h-10 sm:h-12 object-cover rounded-lg"
                    />
                  </td>
                  <td className="py-2 px-4 font-medium text-gray-900 whitespace-nowrap">
                    #{order._id}
                  </td>
                  <td className="py-2 px-4">
                    {new Date(order.createdat).toLocaleDateString()}
                  </td>
                  <td className="py-2 px-4">
                    {order.shippingaddress
                      ? `${order.shippingaddress.city}, ${order.shippingaddress.country}`
                      : "N/A"}
                  </td>
                  <td className="py-2 px-4">{order.orderItem.length}</td>
                  <td className="py-2 px-4">${order.totalPrice}</td>
                  <td className="py-2 px-4">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        order.isPaid
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-4 text-center text-gray-500">
                  You have no orders
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyorderPage;




