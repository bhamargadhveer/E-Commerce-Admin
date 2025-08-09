import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AiFillEdit } from "react-icons/ai";

function ProductForm({ products, setProducts }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = id !== undefined;
  const [form, setForm] = useState({
    image: "",
    title: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
  });

  useEffect(() => {
    if (isEdit) {
      const existing = products[parseInt(id)];
      if (existing) {
        setForm(existing);
      }
    }
  }, [id]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit() {
    if (isEdit) {
      const updated = [...products];
      updated[parseInt(id)] = form;
      setProducts(updated);
    } else {
      setProducts([...products, form]);
    }

    navigate("/products");
  }

  return (
    <div className="p-3">
      <h1 className="text-3xl font-bold flex items-center gap-2 mb-5">
        <AiFillEdit /> {isEdit ? "Edit Product" : "Add Product"}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white p-5 rounded shadow col-span-1">
          <h2 className="text-sm font-medium">Product Image</h2>
          <div className="w-full aspect-square bg-gray-100 rounded flex items-center justify-center overflow-hidden my-2 border border-gray-400">
            {form.image ? (
              <img src={form.image} alt="Preview" className="object-cover w-full h-full" />
            ) : (
              <span className="text-gray-400 text-sm">Thumbnail</span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium">Image URL</label>
            <input
              type="text"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Image Url..."
              className="mt-1 block w-full border px-3 py-2 rounded text-sm border-gray-300 outline-none"
            />
          </div>
        </div>

        <div className="bg-white p-5 rounded shadow col-span-2">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium">Product Name</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="mt-1 block w-full border px-3 py-2 rounded text-sm border-gray-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                className="mt-1 block w-full border px-3 py-2 rounded text-sm border-gray-400 outline-none"
                rows="3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Category</label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="mt-1 block w-full border px-3 py-2 rounded text-sm border-gray-400 outline-none"
              />
            </div>

            <div className="flex gap-4">
              <div className="w-1/2">
                <label className="block text-sm font-medium">Price</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  className="mt-1 block w-full border px-3 py-2 rounded text-sm border-gray-400 outline-none"
                />
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-medium">Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  className="mt-1 block w-full border px-3 py-2 rounded text-sm border-gray-400 outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-[#343a40] text-white py-2 rounded font-semibold cursor-pointer"
            >
              {isEdit ? "Update" : "Save"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ProductForm;
