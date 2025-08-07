import React, { useState } from "react";
import { Link } from "react-router-dom";

const OrderManagement = () => {
  const [orders, setOrders] = useState([
    {
      _id: "101",
      user: "John Doe",
      createdAt: "2025-07-22",
      totalPrice: 150.0,
      isPaid: true,
      isDelivered: false,
    },
    {
      _id: "102",
      user: "Jane Smith",
      createdAt: "2025-07-21",
      totalPrice: 230.5,
      isPaid: false,
      isDelivered: false,
    },
  ]);

  const markAsDelivered = (orderId) => {
    const confirmed = window.confirm("Mark this order as delivered?");
    if (confirmed) {
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, isDelivered: true } : order
        )
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Order Management</h2>

      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="min-w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-100 text-xs uppercase text-gray-700">
            <tr>
              <th className="py-3 px-4">Order ID</th>
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Total</th>
              <th className="py-3 px-4">Paid</th>
              <th className="py-3 px-4">Delivered</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{order._id}</td>
                <td className="py-3 px-4">{order.user}</td>
                <td className="py-3 px-4">{order.createdAt}</td>
                <td className="py-3 px-4">${order.totalPrice.toFixed(2)}</td>
                <td className="py-3 px-4">
                  {order.isPaid ? (
                    <span className="text-green-600 font-medium">Paid</span>
                  ) : (
                    <span className="text-red-500 font-medium">Not Paid</span>
                  )}
                </td>
                <td className="py-3 px-4">
                  {order.isDelivered ? (
                    <span className="text-green-600 font-medium">Delivered</span>
                  ) : (
                    <span className="text-yellow-500 font-medium">Pending</span>
                  )}
                </td>
                <td className="py-3 px-4 space-x-2">
                  <Link
                    to={`/admin/orders/${order._id}`}
                    className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                  >
                    View
                  </Link>
                  {!order.isDelivered && (
                    <button
                      onClick={() => markAsDelivered(order._id)}
                      className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                    >
                      Deliver
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagement;
