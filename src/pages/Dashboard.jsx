import { useState } from "react";

function Dashboard() {
  const [products] = useState([
    { id: 1, title: "Shirt 1", price: 1000, category: "Clothing" },
    { id: 2, title: "Shirt 2", price: 800, category: "Clothing" },
    { id: 3, title: "Shirt 3", price: 1200, category: "Clothing" }
  ]);

  const [categories] = useState([
    { id: 1, name: "Clothing" },
    { id: 2, name: "Accessories" },
    { id: 3, name: "Electronics" },
  ]);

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


  const totalRevenue = orders.reduce((total, order) => {
    const orderTotal = order.products.reduce(
      (sum, product) => sum + product.price * product.quantity,
      0
    );
    return total + orderTotal;
  }, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Products</h2>
          <p className="text-3xl font-bold">{products.length}</p>
        </div>

        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-lg font-semibold">Categories</h2>
          <p className="text-3xl font-bold">{categories.length}</p>
        </div>

        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-lg font-semibold">Orders</h2>
          <p className="text-3xl font-bold">{orders.length}</p>
        </div>

        <div className="p-4 bg-white rounded-lg shadow col-span-3">
          <h2 className="text-lg font-semibold">Total Revenue</h2>
          <p className="text-3xl font-bold">${totalRevenue}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
