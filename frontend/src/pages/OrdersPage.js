import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/v1/orders");
        setOrders(res.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Orders Fetch Error:", err);
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return (
    <div className="max-w-4xl mx-auto p-4 flex justify-center py-20">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen py-8 px-4 mt-16  ">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-xl font-bold text-gray-800 mb-6 px-2">My Orders ({orders.length})</h1>
        
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white p-12 text-center rounded shadow-sm">
                <div className="text-4xl mb-4">🛒</div>
                <h3 className="text-lg font-bold text-gray-800">No Orders Yet</h3>
                <Link to="/" className="text-blue-600 font-bold mt-2 inline-block">Start Shopping</Link>
            </div>
          ) : (
            orders.map(order => (
              <div key={order._id} className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-4 border-b bg-gray-50/50 flex flex-wrap justify-between gap-4 text-xs font-bold text-gray-500 tracking-tight">
                    <div className="flex gap-6">
                        <div>ORDER PLACED: <span className="text-gray-800 font-black">{new Date(order.orderDate).toLocaleDateString()}</span></div>
                        <div>TOTAL: <span className="text-gray-800 font-black">₹{order.totalAmount?.toLocaleString()}</span></div>
                        <div>SHIP TO: <span className="text-blue-600 font-black uppercase">{order.customerName}</span></div>
                    </div>
                    <div>ORDER # <span className="text-blue-600 font-black">{order._id.slice(-8).toUpperCase()}</span></div>
                </div>
                
                <div className="p-5 flex flex-col gap-6">
                    {order.products?.map((item, idx) => (
                      <Link to={`/order/${order._id}`} key={idx} className="flex gap-4 group">
                        <img 
                          src={item.productId?.image || "https://via.placeholder.com/80"} 
                          alt="p" 
                          className="w-20 h-20 object-contain rounded border border-gray-100 p-1 bg-white shrink-0"
                        />
                        <div className="flex-1">
                            <h4 className="text-sm font-bold text-blue-600 group-hover:text-blue-800 group-hover:underline line-clamp-2">
                                {item.productId?.name || "Product Archive Tracking"}
                            </h4>
                            <div className="mt-1 text-xs text-gray-500 font-medium">Qty: {item.quantity}</div>
                            <div className="mt-2 inline-flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${order.status === 'Delivered' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                                <span className="text-[13px] font-black text-gray-800">{order.status}</span>
                            </div>
                        </div>
                        <div className="hidden sm:flex flex-col gap-2">
                             <button className="bg-[#2874f0] text-white text-[11px] font-black py-1.5 px-4 rounded shadow-sm hover:shadow transition-all">Track Item</button>
                             <button className="bg-white border text-gray-700 text-[11px] font-bold py-1.5 px-4 rounded hover:bg-gray-50 shadow-sm transition-all whitespace-nowrap">Order Details</button>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
