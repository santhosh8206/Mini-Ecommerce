import { useState, useEffect } from "react";
import { api } from "../utils/api";

export default function DashboardHome() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get("/admin/analytics");
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Analytics Error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) return (
    <div className="p-8 space-y-8 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-gray-200 rounded-2xl border border-gray-100 shadow-sm"></div>)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="h-96 bg-gray-200 rounded-2xl shadow-sm border border-gray-100"></div>
        <div className="h-96 bg-gray-200 rounded-2xl shadow-sm border border-gray-100"></div>
      </div>
    </div>
  );

  const { stats, categories, brands } = data || {};

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col mb-8">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Enterprise Overview</h1>
          <p className="text-gray-500 font-medium">Real-time inventory intelligence & distribution metrics</p>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-xs font-black uppercase tracking-wider">Total Catalog</span>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">📦</div>
          </div>
          <div className="text-3xl font-black text-gray-900">{stats?.totalProducts?.toLocaleString()}</div>
          <div className="text-[10px] text-green-600 font-bold mt-1 uppercase">Items Live</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
           <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-xs font-black uppercase tracking-wider">Inventory Volume</span>
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">🏛️</div>
          </div>
          <div className="text-3xl font-black text-gray-900">{stats?.totalStock?.toLocaleString()}</div>
          <div className="text-[10px] text-indigo-600 font-bold mt-1 uppercase">Units in Warehouse</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-xs font-black uppercase tracking-wider">Asset Valuation</span>
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">💰</div>
          </div>
          <div className="text-3xl font-black text-gray-900">₹{Math.floor(stats?.totalValue / 100000).toLocaleString()}L</div>
          <div className="text-[10px] text-emerald-600 font-bold mt-1 uppercase">Estimated Market Value</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-xs font-black uppercase tracking-wider">Out of Stock</span>
            <div className="p-2 bg-rose-50 rounded-lg text-rose-600">⚠️</div>
          </div>
          <div className="text-3xl font-black text-rose-600 font-mono">{stats?.outOfStock}</div>
          <div className="text-[10px] text-rose-600 font-bold mt-1 uppercase">Critical Restock Required</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Analytics */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Category Distribution</h3>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">SECURED DATA</span>
          </div>
          
          <div className="space-y-5">
            {categories?.map((cat, idx) => {
              const percentage = Math.round((cat.count / stats.totalProducts) * 100);
              return (
                <div key={idx} className="group cursor-default">
                  <div className="flex justify-between items-end mb-1.5 px-0.5">
                    <span className="text-sm font-bold text-gray-700 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{cat._id || "Uncategorized"}</span>
                    <span className="text-xs font-black text-gray-400">{cat.count} Units ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-50 h-2.5 rounded-full overflow-hidden border border-gray-100 p-[1px]">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full shadow-[0_0_8px_rgba(59,130,246,0.3)] transition-all duration-700 ease-out"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Brand Analytics */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Marketplace Brands</h3>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">TOP 10 PENETRATION</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
             {brands?.map((brand, idx) => (
                <div key={idx} className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-center gap-4 hover:bg-white hover:shadow-md hover:scale-[1.02] transition-all cursor-default group overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-1 opacity-5 group-hover:opacity-20 translate-x-1/4 -translate-y-1/4 transition-opacity">
                         <span className="text-5xl font-black uppercase">{brand._id?.slice(0, 1)}</span>
                    </div>
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-gray-400 font-black text-xs border border-gray-100 shadow-sm z-10 shrink-0">
                        {idx + 1}
                    </div>
                    <div className="flex flex-col z-10 min-w-0">
                        <span className="text-sm font-bold text-gray-800 line-clamp-1 truncate">{brand._id || "Generic"}</span>
                        <span className="text-[10px] text-gray-400 font-bold tracking-widest">{brand.count} SKUs</span>
                    </div>
                </div>
             ))}
          </div>

          <div className="mt-8 p-4 bg-indigo-600 rounded-xl text-white flex items-center justify-between shadow-lg shadow-indigo-100">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-lg animate-bounce">💡</div>
                    <div>
                        <div className="text-xs font-black uppercase opacity-60 leading-none">Insight of the Day</div>
                        <div className="text-sm font-bold mt-0.5 tracking-tight">Focus on {brands?.[0]?._id} - Highest catalog growth detected!</div>
                    </div>
                </div>
          </div>
        </div>
      </div>
    </div>
  );
}
