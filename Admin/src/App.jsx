import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import DashboardHome from "./pages/DashboardHome";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

export default function App() {
  const [search, setSearch] = useState("");

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="flex bg-gray-50 font-sans w-full min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col w-full">
          <Topbar search={search} setSearch={setSearch} />
          <div className="flex-1 overflow-y-auto w-full">
              <Routes>
                <Route path="/" element={<DashboardHome />} />
                <Route path="/admin" element={<DashboardHome />} />
                <Route path="/admin/products" element={<Products />} />
                <Route path="/admin/orders" element={<Orders />} />
                <Route path="/admin/add" element={<AddProduct />} />
                <Route path="/admin/product/edit/:id" element={<EditProduct />} />
              </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}
