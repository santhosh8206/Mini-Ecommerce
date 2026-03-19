import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gradient-to-b from-blue-600 to-blue-800 text-white p-5 sticky top-0">
      <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
      <nav className="flex flex-col gap-6 text-lg font-medium">
        <Link to="/admin" className="hover:text-blue-200 transition-colors">Dashboard</Link>
        <Link to="/admin/products" className="hover:text-blue-200 transition-colors">Products</Link>
        <Link to="/admin/orders" className="hover:text-blue-200 transition-colors">Orders</Link>
      </nav>
    </div>
  );
}
