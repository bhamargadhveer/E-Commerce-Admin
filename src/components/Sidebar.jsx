import { Link } from "react-router-dom";
import { FiBox, FiHome, FiShoppingCart, FiTag, FiUser } from "react-icons/fi";

function Sidebar() {
  return (
    <div className="bg-[#212529] fixed left-0 top-0 h-screen w-50 text-white px-4 py-5">
      <div className="mb-10">
        <h1 className="text-3xl font-bold px-2">
          <Link to="/">BHAMER</Link>{" "}
        </h1>
      </div>
      <ul className="space-y-3 flex-col">
        <li>
          <Link
            to="/"
            className="flex items-center gap-2 hover:bg-[#343a40] p-2 rounded-md"
          >
            {" "}
            <FiHome />
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/users"
            className="flex items-center gap-2 hover:bg-[#343a40] p-2 rounded-md"
          >
            <FiUser />
            Users
          </Link>
        </li>
        <li>
          <Link
            to="/products"
            className="flex items-center gap-2 hover:bg-[#343a40] p-2 rounded-md"
          >
            <FiBox /> Products
          </Link>
        </li>
        <li>
          <Link
            to="/categories"
            className="flex items-center gap-2 hover:bg-[#343a40] p-2 rounded-md"
          >
            <FiTag /> Categories
          </Link>
        </li>
        <li>
          <Link
            to="/orders"
            className="flex items-center gap-2 hover:bg-[#343a40] p-2 rounded-md"
          >
            <FiShoppingCart /> Orders
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
