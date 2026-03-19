import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../utils/api";

const categoriesDef = [
    {
        id: 1, name: "Fashion", icon: "👕",
        subcategories: [
            { id: 101, name: "Men's Wear", brands: ["Nike", "Adidas", "Puma", "Levis", "Zara", "USPA", "Wrangler"] },
            { id: 102, name: "Women's Wear", brands: ["H&M", "Forever 21", "Biba", "Libas", "Only", "Vero Moda"] },
            { id: 103, name: "Footwear", brands: ["Bata", "Skechers", "Crocs", "Aldo", "Red Tape", "Woodland"] },
            { id: 104, name: "Kids' Wear", brands: ["Mothercare", "Gini & Jony", "Hopscotch", "FirstCry", "USPA Kids"] },
            { id: 105, name: "Watches & Accessories", brands: ["Fossil", "Titan", "Casio", "Ray-Ban", "Fastrack", "Daniel Wellington"] }
        ]
    },
    {
        id: 2, name: "Mobiles", icon: "📱",
        subcategories: [
            { id: 201, name: "Smartphones", brands: ["Apple", "Samsung", "Xiaomi", "OnePlus", "Realme", "Google", "Motorola", "Nothing"] },
            { id: 202, name: "Feature Phones", brands: ["Nokia", "Lava", "Itel", "Jio", "Micromax"] },
            { id: 203, name: "Mobile Accessories", brands: ["Spigen", "Boat", "OnePlus", "Apple", "Samsung", "Anker"] }
        ]
    },
    {
        id: 3, name: "Beauty", icon: "💄",
        subcategories: [
            { id: 301, name: "Makeup", brands: ["Maybelline", "Lakme", "L'Oreal", "MAC", "Sugar", "Nykaa"] },
            { id: 302, name: "Skincare", brands: ["Nivea", "Neutrogena", "Mamaearth", "Cetaphil", "Minimalist", "Dove"] },
            { id: 303, name: "Fragrances", brands: ["Beardo", "Engage", "Axe", "Fogg", "Wild Stone", "Titan Skinn"] },
            { id: 304, name: "Personal Care", brands: ["Philips", "Panasonic", "Vega", "Braun", "Syska"] }
        ]
    },
    {
        id: 4, name: "Electronics", icon: "💻",
        subcategories: [
            { id: 401, name: "Laptops", brands: ["Apple", "HP", "Dell", "Lenovo", "ASUS", "Acer", "MSI"] },
            { id: 402, name: "Audio", brands: ["Sony", "Bose", "JBL", "Sennheiser", "Boat", "Skullcandy", "Noise"] },
            { id: 403, name: "Smart Wearables", brands: ["Apple", "Samsung", "Fitbit", "Garmin", "Amazfit", "Fossil"] },
            { id: 404, name: "Cameras", brands: ["Canon", "Nikon", "Sony", "Fujifilm", "GoPro"] },
            { id: 405, name: "Tablets", brands: ["Apple", "Samsung", "Lenovo", "Xiaomi", "Realme"] }
        ]
    },
    {
        id: 5, name: "Home", icon: "🛏️",
        subcategories: [
            { id: 501, name: "Living Room", brands: ["IKEA", "Pepperfry", "Home Centre", "Nilkamal", "Godrej Interio"] },
            { id: 502, name: "Kitchen & Dining", brands: ["Prestige", "Pigeon", "Hawkins", "Milton", "Cello", "Borosil"] },
            { id: 503, name: "Decor", brands: ["D'Decor", "Bombay Dyeing", "Spaces", "Usha", "Philips Lighting"] },
            { id: 504, name: "Home Storage", brands: ["Hode", "Amazon Basics", "Cello", "Nilkamal", "Kuber Industries"] }
        ]
    },
    {
        id: 6, name: "Appliances", icon: "❄️",
        subcategories: [
            { id: 601, name: "Refrigerators", brands: ["Samsung", "LG", "Whirlpool", "Haier", "Godrej"] },
            { id: 602, name: "Washing Machines", brands: ["Bosch", "Samsung", "IFB", "LG", "Panasonic"] },
            { id: 603, name: "Air Conditioners", brands: ["Voltas", "Blue Star", "Daikin", "Hitachi", "Lloyd"] },
            { id: 604, name: "Televisions", brands: ["Sony", "Samsung", "MI", "LG", "OnePlus", "VU", "TCL"] }
        ]
    },
    {
        id: 7, name: "Toys, Baby & More", icon: "🧸",
        subcategories: [
            { id: 701, name: "Toys", brands: ["Hot Wheels", "Lego", "Barbie", "Nerf", "Disney", "Fisher-Price"] },
            { id: 702, name: "Baby Care", brands: ["Pampers", "Huggies", "Johnson's", "Himalaya", "Sebamed"] },
            { id: 703, name: "Baby Gear", brands: ["LuvLap", "Chicco", "R for Rabbit", "Fisher-Price"] }
        ]
    },
    {
        id: 8, name: "Food & Grocery", icon: "🥗",
        subcategories: [
            { id: 801, name: "Staples", brands: ["Fortune", "Tata", "Aashirvaad", "Daawat", "Catch"] },
            { id: 802, name: "Snacks", brands: ["Lay's", "Kurkure", "Haldiram's", "Cadbury", "Amul"] },
            { id: 803, name: "Beverages", brands: ["Pepsi", "Coke", "Red Bull", "Nescafe", "Taj Mahal"] }
        ]
    },
    {
        id: 9, name: "Auto Accessories", icon: "🚗",
        subcategories: [
            { id: 901, name: "Car Care", brands: ["3M", "Formula 1", "Turtle Wax", "Motul", "Michelin"] },
            { id: 902, name: "Helmet & Gear", brands: ["Vega", "Steelbird", "Studds", "Royal Enfield", "LS2"] }
        ]
    },
    {
        id: 10, name: "2 Wheelers", icon: "🛵",
        subcategories: [
            { id: 1001, name: "Electric Bikes", brands: ["Ola Electric", "Ather", "TVS", "Bajaj", "Revolt"] }
        ]
    },
    {
        id: 11, name: "Sports & More", icon: "🎾",
        subcategories: [
            { id: 1101, name: "Indoor/Outdoor", brands: ["Yonex", "Cosco", "Spartan", "Spalding", "Decathlon"] },
            { id: 1102, name: "Gym Gear", brands: ["Lifelong", "Kore", "Fitbit", "Stryder", "Cockatoo"] }
        ]
    },
    {
        id: 12, name: "Books & More", icon: "📖",
        subcategories: [
            { id: 1201, name: "Literature", brands: ["Penguin", "HarperCollins", "Scholastic", "Bloomsbury"] },
            { id: 1202, name: "Entrance Exams", brands: ["Arihant", "Oswaal", "Dinesh", "S.Chand"] }
        ]
    },
    {
        id: 13, name: "Furniture", icon: "🛋️",
        subcategories: [
            { id: 1301, name: "Bedroom", brands: ["Sleepwell", "Kurl-On", "The Sleep Company", "Godrej Interio"] },
            { id: 1302, name: "Office", brands: ["Nilkamal", "Wakefit", "Durian", "GreenSoul"] }
        ]
    }
];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  
  // Pagination & Metadata States
  const [totalCount, setTotalCount] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  // Derive dynamic brand mapping logic
  let availableBrands = [];
  if (categoryFilter) {
      const cat = categoriesDef.find(c => c.name === categoryFilter);
      if (cat) {
          availableBrands = [...new Set(cat.subcategories.flatMap(sub => sub.brands))];
      }
  } else {
      availableBrands = [...new Set(categoriesDef.flatMap(c => c.subcategories.flatMap(s => s.brands)))];
  }
  availableBrands.sort();

  const fetchProducts = () => {
      setLoading(true);
      let endpoint = `/products?page=${page}&limit=${limit}`;
      if (categoryFilter) endpoint += `&category=${encodeURIComponent(categoryFilter)}`;
      if (brandFilter) endpoint += `&brand=${encodeURIComponent(brandFilter)}`;
      if (search) endpoint += `&keyword=${encodeURIComponent(search)}`;

      api.get(endpoint)
          .then(res => {
              const fetched = res.data.products || res.data || [];
              setProducts(fetched);
              const total = res.data.total || fetched.length || 0;
              setTotalCount(total);
              setTotalPages(Math.ceil(total / limit) || 1);
              setLoading(false);
          })
          .catch(err => {
              console.error(err);
              setLoading(false);
          });
  };

  // Implement 300ms debounced fetching for fluid search typing without spamming network queries
  useEffect(() => {
      const delayDebounce = setTimeout(() => {
          fetchProducts();
      }, 300);
      return () => clearTimeout(delayDebounce);
  }, [page, categoryFilter, brandFilter, search]);

  const handleDelete = async (id) => {
      if (!window.confirm("Are you sure you completely want to delete this product?")) return;
      try {
          await api.delete(`/admin/product/${id}`);
          fetchProducts(); // Refresh precisely to get updated counts
      } catch (err) {
          console.error(err);
          alert("Failed to delete product");
      }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
          <h2 className="text-[22px] font-bold text-gray-800">Products Catalog ({totalCount})</h2>
          <Link to="/admin/add">
            <button className="bg-[#2874f0] hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-sm transition-all flex items-center gap-2">
                + Add New Product
            </button>
          </Link>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <input 
              type="text"
              placeholder="🔍 Search products by keyword (Name, Brand, etc)..."
              value={search}
              onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1); // Jump back to page 1 on new search
              }}
              className="w-full sm:flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
          />
          <select 
              value={categoryFilter}
              onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setBrandFilter(""); // Wipe brand filter entirely when jumping categories to prevent mismatched data pulls
                  setPage(1); // Reset pagination on new filter
              }}
              className="w-full sm:w-48 px-4 py-2.5 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium text-gray-700"
          >
              <option value="">📁 All Categories</option>
              {categoriesDef.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
          </select>

          <select 
              value={brandFilter}
              onChange={(e) => {
                  setBrandFilter(e.target.value);
                  setPage(1); // Reset pagination on new filter
              }}
              className="w-full sm:w-48 px-4 py-2.5 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium text-gray-700"
          >
              <option value="">⭐ All Brands</option>
              {availableBrands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
              ))}
          </select>
      </div>

      {loading ? (
          <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 text-center text-gray-500 font-bold">
              ⏳ Loading Database...
          </div>
      ) : products.length === 0 ? (
          <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 text-center text-gray-500 font-medium">
              No products loaded yet. Create your first product!
          </div>
      ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                  <thead>
                      <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-200">
                          <th className="p-4 font-semibold">Preview</th>
                          <th className="p-4 font-semibold">Category</th>
                          <th className="p-4 font-semibold">Price</th>
                          <th className="p-4 font-semibold">Stock</th>
                          <th className="p-4 font-semibold text-right">Actions</th>
                      </tr>
                  </thead>
                  <tbody>
                      {products.map(prod => (
                          <tr key={prod._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                              <td className="p-4 flex items-center gap-4">
                                  <img src={prod.image || "https://via.placeholder.com/50"} className="w-12 h-12 object-cover rounded shadow-sm border border-gray-100" alt="product" />
                                  <div className="font-semibold text-sm text-gray-800 line-clamp-1 max-w-[200px]">{prod.name}</div>
                              </td>
                              <td className="p-4 text-sm text-gray-600 font-medium">{prod.category || "Uncategorized"}</td>
                              <td className="p-4 text-sm font-bold text-gray-800">₹{prod.price?.toLocaleString()}</td>
                              <td className="p-4">
                                  <span className={`px-2.5 py-1 rounded-full text-[11px] uppercase tracking-wide font-black ${prod.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                      {prod.stock > 0 ? `${prod.stock} In Stock` : "Out of Stock"}
                                  </span>
                              </td>
                              <td className="p-4 text-right flex items-center justify-end gap-2">
                                  <Link to={`/admin/product/edit/${prod._id}`}>
                                      <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-[13px] font-bold py-1.5 px-4 rounded-md transition-colors">
                                          ✏️ EDIT
                                      </button>
                                  </Link>
                                  <button onClick={() => handleDelete(prod._id)} className="bg-red-50 hover:bg-red-100 text-red-600 text-[13px] font-bold py-1.5 px-4 rounded-md transition-colors">
                                      🗑️ DELETE
                                  </button>
                              </td>
                          </tr>
                      ))}
                      {products.length === 0 && (
                          <tr><td colSpan="5" className="p-8 text-center text-gray-500">No products matched your search.</td></tr>
                      )}
                  </tbody>
              </table>
              {/* Pagination UI Controls */}
              {totalPages > 1 && (
                  <div className="flex justify-between items-center p-4 border-t border-gray-100 bg-gray-50/50">
                      <span className="text-sm text-gray-500 font-medium">
                          Showing Page <strong className="text-gray-800">{page}</strong> of <strong className="text-gray-800">{totalPages}</strong>
                      </span>
                      <div className="flex gap-2">
                          <button 
                              onClick={() => setPage(p => Math.max(1, p - 1))}
                              disabled={page === 1}
                              className="px-4 py-2 border border-gray-300 rounded-md text-[13px] font-bold text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-all shadow-sm"
                          >
                              Previous
                          </button>
                          <button 
                              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                              disabled={page === totalPages}
                              className="px-4 py-2 border border-gray-300 rounded-md text-[13px] font-bold text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-all shadow-sm"
                          >
                              Next
                          </button>
                      </div>
                  </div>
              )}
          </div>
      )}
    </div>
  );
}
