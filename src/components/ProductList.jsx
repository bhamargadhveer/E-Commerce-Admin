import { Link } from "react-router-dom";
import { FiBox, FiEdit, FiTrash, FiPlus } from "react-icons/fi";

function ProductList({ products, setProducts }) {

  function handleDelete(index) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return;

    const updated = products.filter((_, i) => i !== index);
    setProducts(updated);
  }

  return (
    <div className="p-3">
      <h1 className="text-3xl font-bold mb-3 flex items-center gap-2">
        <FiBox />
        Products
      </h1>

      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-gray-500">
          Dashboard / <span className="font-semibold">Products</span>
        </p>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search..."
            className="border border-gray-300 outline-none px-4 py-1 rounded text-sm w-70"
          />

          <Link
            className="bg-[#343a40] text-white py-1 px-3 rounded-sm cursor-pointer flex items-center text-sm gap-2 font-semibold"
            to="/products/form"
          >
            {" "}
            <FiPlus /> New
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-sm">
        <table className="w-full text-sm overflow-hidden">
          <thead className="bg-[#343a40] text-white">
            <tr className="text-left">
              <th className="px-4 py-2 font-semibold text-center">#</th>
              <th className="w-35 py-2 font-semibold text-center">Image</th>
              <th className="w-70 py-2 px-5 font-semibold">Title</th>
              <th className="px-4 py-2 font-semibold">Category</th>
              <th className="px-4 py-2 font-semibold">Price</th>
              <th className="px-4 py-2 font-semibold text-center">Quantity</th>
              <th className="px-2 py-2 font-semibold text-center">Edit / Delete</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr
                key={index}
                className="border-b border-gray-300 hover:bg-gray-50 text-left cursor-pointer"
              >
                <td className="px-4 py-2 font-semibold text-center">{index + 1}</td>
                <td className="w-35 py-2 flex justify-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-20 h-20 object-cover rounded-sm"
                  />
                </td>
                <td className="px-5 py-2 font-semibold">{product.title}</td>
                <td className="px-4 py-2">{product.category}</td>
                <td className="px-4 py-2 font-semibold">Rs. {product.price}</td>
                <td className="px-4 py-2 text-center">{product.quantity}</td>
                <td className="px-2 py-2 space-x-5 text-center">
                  <button className="text-[#343a40] text-2xl cursor-pointer hover:scale-120 transition">
                    <Link to={`/products/edit/${index}`}>
                      <FiEdit />
                    </Link>

                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="text-red-500 text-2xl cursor-pointer hover:scale-110 transition"
                  >
                    <FiTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductList;
