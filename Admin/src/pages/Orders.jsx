import { useState, useEffect } from "react";
import { api } from "../utils/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null); // Track which order is currently having its status updated

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/orders");
      setOrders(res.data || []);
      setLoading(false);
    } catch (err) {
      console.error("Order Fetch Error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, newStatus) => {
    setUpdating(id);
    try {
      await api.put(`/admin/order/${id}`, { status: newStatus });
      // Optimized update - modify state locally instead of full refresh
      setOrders(prev => prev.map(order => 
        order._id === id ? { ...order, status: newStatus } : order
      ));
      setUpdating(null);
    } catch (err) {
      console.error("Failed to update status:", err);
      setUpdating(null);
      alert("Failed to update status. Please try again.");
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending": return "bg-amber-100 text-amber-700 border-amber-200";
      case "Processing": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Shipped": return "bg-indigo-100 text-indigo-700 border-indigo-200";
      case "Delivered": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "Cancelled": return "bg-rose-100 text-rose-700 border-rose-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Order Tracking System</h1>
          <p className="text-sm text-gray-500 font-medium">Manage and track customer purchases in real-time</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3">
          <span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span>
          <span className="text-gray-700 text-sm font-bold uppercase tracking-wider">{orders.length} Active Orders</span>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-24 bg-gray-200/50 animate-pulse rounded-xl border border-dashed border-gray-300"></div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white p-16 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Orders Found</h3>
            <p className="text-gray-500 max-w-xs mx-auto">When customers place orders, they will appear here for tracking and fulfillment.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 text-gray-400 text-[11px] uppercase tracking-[0.1em] font-black border-b border-gray-100">
                  <th className="p-5">Order Reference</th>
                  <th className="p-5">Customer Information</th>
                  <th className="p-5">Purchased Items</th>
                  <th className="p-5">Total Value</th>
                  <th className="p-5">Fulfillment Status</th>
                  <th className="p-5 text-right">Batch Execution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50/40 transition-all group">
                    <td className="p-5">
                      <div className="flex flex-col">
                        <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded w-fit mb-1 truncate max-w-[120px]">
                          #{order._id.slice(-8).toUpperCase()}
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">
                          {new Date(order.orderDate).toLocaleDateString(undefined, {
                            month: 'short', day: 'numeric', year: 'numeric'
                          })}
                        </span>
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-800">{order.customerName}</span>
                        <span className="text-xs text-gray-500 truncate max-w-[200px]">{order.shippingAddress}</span>
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex -space-x-2 overflow-hidden hover:space-x-1 transition-all duration-300 w-fit">
                          {order.products?.map((p, idx) => (
                              <div key={idx} className="relative group/item inline-block">
                                  <img 
                                      src={p.productId?.image || "https://via.placeholder.com/40"} 
                                      alt="p" 
                                      className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm bg-gray-50"
                                  />
                                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-900 text-white text-[10px] font-bold rounded shadow-xl whitespace-nowrap opacity-0 group-hover/item:opacity-100 transition-opacity pointer-events-none z-50">
                                      {p.productId?.name || "Product Deleted"} <span className="text-blue-400">×{p.quantity}</span>
                                  </div>
                              </div>
                          ))}
                      </div>
                      <div className="mt-1 text-[10px] text-gray-400 font-bold uppercase">
                          {order.products?.length || 0} ITEMS IN BATCH
                      </div>
                    </td>
                    <td className="p-5 text-[15px] font-black text-gray-900 whitespace-nowrap">
                      ₹{order.totalAmount?.toLocaleString()}
                    </td>
                    <td className="p-5">
                        <span className={`px-3 py-1.5 rounded-lg border-2 text-[11px] font-black uppercase tracking-wider ${getStatusStyle(order.status)}`}>
                            {order.status}
                        </span>
                    </td>
                    <td className="p-5 text-right">
                      <div className="relative inline-block text-left">
                        <select
                          disabled={updating === order._id}
                          value={order.status}
                          onChange={(e) => updateStatus(order._id, e.target.value)}
                          className={`appearance-none bg-white border border-gray-200 text-gray-700 py-1.5 pl-3 pr-8 rounded-lg text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer hover:border-blue-300 shadow-sm ${updating === order._id ? 'opacity-50' : ''}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        {/* Custom arrow for select */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                          <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
