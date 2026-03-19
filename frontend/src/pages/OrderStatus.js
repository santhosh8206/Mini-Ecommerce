import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function OrderStatus() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/v1/order/${id}`);
        setOrder(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Order Fetch Error:", err);
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return (
    <div className="max-w-4xl mx-auto p-20 flex justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );

  if (!order) return (
    <div className="max-w-4xl mx-auto p-20 text-center font-bold text-gray-700">Order not found.</div>
  );

  const steps = ["Pending", "Processing", "Shipped", "Delivered"];
  const currentStepIndex = steps.indexOf(order.status);

  return (
    <div className="bg-gray-100 min-h-screen py-8 px-4 mt-16">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 flex items-center gap-2 text-sm font-bold text-gray-500">
            <Link to="/page/orders" className="hover:text-blue-600">My Orders</Link>
            <span>/</span>
            <span className="text-gray-900 uppercase">Order Details</span>
        </div>

        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="p-8 border-b flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-2">
                    <h1 className="text-xl font-black text-gray-800 uppercase tracking-tight">Delivery Tracking</h1>
                    <div className="text-sm font-bold text-gray-400">ORDER # <span className="text-blue-600">{order._id.toUpperCase()}</span></div>
                </div>
                
                {/* Stepper Component */}
                <div className="flex-1 max-w-xl">
                    <div className="flex justify-between items-center relative gap-4">
                        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 -z-10">
                            <div 
                                className="h-full bg-green-500 transition-all duration-1000" 
                                style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
                            ></div>
                        </div>
                        
                        {steps.map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-2 bg-white px-2">
                                <div className={`w-6 h-6 rounded-full border-4 transition-all duration-300 ${idx <= currentStepIndex ? 'bg-green-500 border-green-200' : 'bg-white border-gray-200'} flex items-center justify-center text-[10px] text-white`}>
                                   {idx <= currentStepIndex && "✓"}
                                </div>
                                <span className={`text-[11px] font-black uppercase tracking-widest ${idx <= currentStepIndex ? 'text-green-600' : 'text-gray-400'}`}>
                                    {step}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-b border-gray-50">
                <div className="p-8">
                    <h3 className="text-[12px] font-black uppercase tracking-wider text-gray-400 mb-4 italic">Shipping Details</h3>
                    <div className="text-sm font-bold text-gray-800 mb-1">{order.customerName}</div>
                    <div className="text-xs text-gray-500 leading-relaxed font-medium">{order.shippingAddress}</div>
                </div>
                <div className="p-8">
                     <h3 className="text-[12px] font-black uppercase tracking-wider text-gray-400 mb-4 italic">Payment Method</h3>
                     <div className="text-sm font-black text-gray-800 uppercase flex items-center gap-2">
                        💳 {order.paymentMethod || "COD (Cash on Delivery)"}
                     </div>
                     <div className="mt-2 text-[10px] text-green-600 font-bold bg-green-50 w-fit px-2 py-0.5 rounded uppercase tracking-widest">
                        {order.status === 'Delivered' ? 'Transaction Complete' : 'Awaiting Fulfillment'}
                     </div>
                </div>
                <div className="p-8">
                    <h3 className="text-[12px] font-black uppercase tracking-wider text-gray-400 mb-4 italic">Order Summary</h3>
                    <div className="space-y-2">
                         <div className="flex justify-between text-xs font-bold text-gray-600">
                            <span>Subtotal ({order.products?.length || 0} Items)</span>
                            <span className="text-gray-900">₹{order.totalAmount?.toLocaleString()}</span>
                         </div>
                         <div className="flex justify-between text-xs font-bold text-gray-600">
                             <span>Shipping Fee</span>
                             <span className="text-green-600">FREE</span>
                         </div>
                         <div className="pt-2 mt-2 border-t flex justify-between text-sm font-black text-gray-900 italic">
                             <span>Grand Total</span>
                             <span className="text-blue-600">₹{order.totalAmount?.toLocaleString()}</span>
                         </div>
                    </div>
                </div>
            </div>

            <div className="p-8 bg-gray-50/30">
                 <h3 className="text-[13px] font-black uppercase tracking-wider text-gray-800 mb-6 italic">Products in Order</h3>
                 <div className="space-y-4">
                    {order.products?.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-6 bg-white p-4 rounded border border-gray-100 shadow-sm hover:border-blue-200 transition-colors">
                             <img 
                                src={item.productId?.image || "https://via.placeholder.com/60"} 
                                alt="p" 
                                className="w-16 h-16 object-contain rounded p-1 bg-white border border-gray-50"
                             />
                             <div className="flex-1">
                                <h4 className="text-sm font-bold text-gray-900 leading-tight mb-1">{item.productId?.name || "Product Archive Tracking"}</h4>
                                <div className="text-xs text-gray-500 font-bold uppercase tracking-tight">Price: ₹{item.productId?.price?.toLocaleString()} × {item.quantity}</div>
                             </div>
                             <div className="hidden sm:block">
                                <button className="bg-white border hover:bg-gray-50 text-gray-700 text-[11px] font-black py-2 px-6 rounded shadow-sm transition-all uppercase tracking-widest">Return Item</button>
                             </div>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
}
