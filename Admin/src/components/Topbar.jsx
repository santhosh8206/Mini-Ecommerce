export default function Topbar({ search, setSearch }) {
  return (
    <div className="flex justify-between items-center p-4 bg-white shadow-sm border-b border-gray-100">
      <input
        placeholder="Search products, orders..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-1/3 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
      />
      <div className="font-bold text-gray-700 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-100 text-blue-600 flex items-center justify-center rounded-full">A</div>
        Admin
      </div>
    </div>
  );
}
