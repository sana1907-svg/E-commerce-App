import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen">

      <h2 className="text-2xl font-bold p-6">
        Admin
      </h2>

      <nav className="flex flex-col">

        <Link
          to="/admin"
          className="px-6 py-3 hover:bg-slate-800"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/products"
          className="px-6 py-3 hover:bg-slate-800"
        >
          Products
        </Link>

        <Link
          to="/admin/categories"
          className="px-6 py-3 hover:bg-slate-800"
        >
          Categories
        </Link>

        <Link
          to="/admin/orders"
          className="px-6 py-3 hover:bg-slate-800"
        >
          Orders
        </Link>

      </nav>
    </aside>
  );
};

export default Sidebar;