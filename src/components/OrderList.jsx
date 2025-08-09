import { useState } from "react";
import { FiShoppingCart } from "react-icons/fi";

function OrderList() {
  const [orders] = useState([
  {
    orderId: "ORD001",
    date: "2025-08-09",
    user: { name: "User 1", email: "user1@gmail.com", phone: "03123456722" },
    products: [
      { title: "Shirt 1", quantity: 2, price: 1000 },
      { title: "Shirt 2", quantity: 1, price: 800 }
    ],
    paymentStatus: "Paid"
  },
  {
    orderId: "ORD002",
    date: "2025-08-08",
    user: { name: "User 2", email: "user2@gmail.com", phone: "03123456722" },
    products: [
      { title: "Shirt 3", quantity: 3, price: 1200 }
    ],
    paymentStatus: "Pending"
  },
  {
    orderId: "ORD003",
    date: "2025-08-07",
    user: { name: "User 3", email: "user3@gmail.com", phone: "03123456722" },
    products: [
      { title: "Shirt 1", quantity: 1, price: 1000 },
      { title: "Shirt 2", quantity: 2, price: 800 }
    ],
    paymentStatus: "Paid"
  },
  {
    orderId: "ORD004",
    date: "2025-08-06",
    user: { name: "User 4", email: "user4@gmail.com", phone: "03123456722" },
    products: [
      { title: "Shirt 4", quantity: 1, price: 1500 },
      { title: "Shirt 5", quantity: 1, price: 900 }
    ],
    paymentStatus: "Pending"
  },
  {
    orderId: "ORD005",
    date: "2025-08-05",
    user: { name: "User 5", email: "user5@gmail.com", phone: "03123456722" },
    products: [
      { title: "Shirt 2", quantity: 3, price: 800 }
    ],
    paymentStatus: "Paid"
  }
]);


  const getTotalPrice = (products) =>
  products.reduce((total, p) => total + p.price * p.quantity, 0);

  return (
    <div className="p-3">
      <h1 className="text-3xl font-bold mb-3 flex items-center gap-2">
        <FiShoppingCart /> Orders
      </h1>

      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-gray-500">
          Dashboard / <span className="font-semibold">Orders</span>
        </p>
        <input
          type="text"
          placeholder="Search..."
          className="border border-gray-300 outline-none px-3 py-1 w-70 rounded text-sm"
        />
      </div>

      <div className="overflow-x-auto bg-white rounded-sm">
    <table className="w-full text-sm text-left">
      <thead className="bg-[#343a40] text-white">
        <tr>
          <th className="px-5 py-2 font-semibold text-center">#</th>
          <th className="px-10 py-2 font-semibold">Order ID</th>
          <th className="px-10 py-2 font-semibold">User</th>
          <th className="px-10 py-2 font-semibold">Email</th>
          <th className="px-10 py-2 font-semibold">Price</th>
          <th className="px-10 py-2 font-semibold">Payment</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order, index) => (
          <tr
            key={index}
            className="border-b border-gray-300 hover:bg-gray-50 cursor-pointer"
            onClick={() => navigate(`/orders/${order.orderId}`)} 
          >
            <td className="px-5 py-3 text-center font-semibold">{index + 1}</td>
            <td className="px-10 py-3">{order.orderId}</td>
            <td className="px-10 py-3">
              {order.user.name}
            </td>
            <td className="px-10 py-3">
             {order.user.email}
            </td>
            <td className="px-10 py-3">
              ${getTotalPrice(order.products)}
            </td>
            <td className="px-5 py-3 text-center">
              <p
                className={`text-white w-25 px-5 py-1 rounded font-semibold cursor-pointer hover:scale-110 transition 
                ${order.paymentStatus === "Paid" ? "bg-[#343a40]" : "bg-red-600"}`}
              >
                {order.paymentStatus}
              </p>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
    </div>
  );
}

export default OrderList;
