import { useState } from "react";
import { FiTag, FiEdit, FiTrash } from "react-icons/fi";

function CategoryList() {
  const [categories, setCategories] = useState([
    { name: "Clothes" },
    { name: "Electronics" },
    { name: "Other" },
  ]);

  const [name, setName] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleAddOrUpdate = () => {
    if (!name.trim()) return alert("Category name is required.");

    if (editIndex !== null) {
      const updated = [...categories];
      updated[editIndex].name = name.trim();
      setCategories(updated);
      setEditIndex(null);
    } else {
      setCategories([...categories, { name: name.trim() }]);
    }

    setName("");
  };

  const handleEdit = (index) => {
    setName(categories[index].name);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this category?");
    if (!confirmDelete) return;

    const updated = categories.filter((_, i) => i !== index);
    setCategories(updated);
    setName("");
    setEditIndex(null);
  };

  return (
    <div className="p-3">
      <h1 className="text-3xl font-bold mb-3 flex items-center gap-2">
        <FiTag /> Categories
      </h1>

      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-gray-500">
          Dashboard / <span className="font-semibold">Categories</span>
        </p>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Enter category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 px-3 py-1 rounded text-sm w-70 outline-none"
          />
          <button
            onClick={handleAddOrUpdate}
            className="bg-[#343a40] text-white px-4 py-1 rounded text-sm font-semibold cursor-pointer"
          >
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-sm">
        <table className="w-full text-sm overflow-hidden ">
          <thead className="bg-[#343a40] text-white">
            <tr className="text-left">
              <th className="px-10 py-2 font-semibold">#</th>
              <th className="px-10 py-2 font-semibold">Category Name</th>
              <th className="px-10 py-2 font-semibold text-center">Edit / Delete</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, index) => (
              <tr
                key={index}
                className="border-b border-gray-300 hover:bg-gray-50 text-left cursor-pointer"
              >
                <td className="px-10 py-3 font-semibold">{index + 1}</td>
                <td className="px-10 py-3 font-semibold">{cat.name}</td>
                <td className="px-10 py-3 text-center space-x-5">
                  <button
                    className="text-[#343a40] text-2xl cursor-pointer hover:scale-110 transition"
                    onClick={() => handleEdit(index)}
                  >
                    <FiEdit />
                  </button>
                  <button
                    className="text-red-500 text-2xl cursor-pointer hover:scale-110 transition"
                    onClick={() => handleDelete(index)}
                  >
                    <FiTrash />
                  </button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center py-4 text-gray-500">
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CategoryList;
