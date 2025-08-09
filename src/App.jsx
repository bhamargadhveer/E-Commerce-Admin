import Sidebar from "./components/Sidebar";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Users from './pages/Users';
import Products from './pages/Products';
import productsData from "./data/Products";
import ProductForm from "./pages/ProductForm";
import Categories from './pages/Categories';
import Orders from './pages/Orders';

function App() {
  const [products, setProducts] = useState(productsData);

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-50 p-5 w-full">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/products" element={<Products products={products} setProducts={setProducts} />} />
          <Route path="/products/form" element={<ProductForm products={products} setProducts={setProducts} />} />
          <Route path="/products/edit/:id" element={<ProductForm products={products} setProducts={setProducts} />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;