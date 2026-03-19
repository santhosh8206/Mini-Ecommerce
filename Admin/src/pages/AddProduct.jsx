import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";

import axios from "axios";

export default function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    stock: "",
    description: "",
    discount: "",
  });

  const [mainImage, setMainImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  
  const [preview, setPreview] = useState(null);
  const [multiPreview, setMultiPreview] = useState([]);
  const [loading, setLoading] = useState(false);

  // Cloudinary credentials (fallback to secure test environment if unmounted)
  const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "ds2rbbntn";
  const CLOUDINARY_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "unsigned_preset";

  // Single image preview
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setMainImage(file);
  };

  // Multiple images preview
  const handleMultiImages = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setMultiPreview(urls);
    setGalleryImages(files);
  };

  const uploadImageToCloudinary = async (file) => {
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", CLOUDINARY_PRESET);
      try {
          const res = await axios.post(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, data);
          return res.data.secure_url;
      } catch (err) {
          console.error("Cloudinary Upload Error:", err);
          return null;
      }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let primaryImgUrl = "";
      let galleryImgUrls = [];

      // 1. Upload to Cloudinary First
      if (mainImage) {
          primaryImgUrl = await uploadImageToCloudinary(mainImage);
          if(!primaryImgUrl) throw new Error("Cloudinary image upload restricted or failed.");
      }

      if (galleryImages.length > 0) {
          const uploadedGallery = await Promise.all(galleryImages.map(img => uploadImageToCloudinary(img)));
          galleryImgUrls = uploadedGallery.filter(url => url !== null);
      }

      // 2. Transmit raw valid string URLs back to backend
      const payload = {
          ...form,
          image: primaryImgUrl,
          images: galleryImgUrls
      };

      await api.post("/admin/product/new", payload);

      alert("✅ Product securely processed and uploaded via Cloudinary!");
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
      alert(`❌ Failed: ${err.message}`);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl">
      <h2 className="text-[22px] font-bold mb-6 text-gray-800">Add New Product</h2>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 grid grid-cols-2 gap-6">
        <input 
            placeholder="Product Name" 
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })} 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
        />
        <input 
            placeholder="Price (₹)" 
            type="number" 
            required
            onChange={(e) => setForm({ ...form, price: e.target.value })} 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
        />

        {/* Category Dropdown */}
        <select 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm text-gray-700" 
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Laptops">Laptops</option>
          <option value="Accessories">Accessories</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
          <option value="Beauty">Beauty</option>
        </select>

        {/* Brand Dropdown */}
        <input 
            placeholder="Brand Name" 
            type="text" 
            required
            onChange={(e) => setForm({ ...form, brand: e.target.value })} 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
        />

        <input 
            placeholder="Stock Quantity" 
            type="number" 
            required
            onChange={(e) => setForm({ ...form, stock: e.target.value })} 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
        />
        
        <div className="relative">
            <input 
                placeholder="Discount %" 
                type="number" 
                onChange={(e) => setForm({ ...form, discount: e.target.value })} 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
            />
        </div>

        {/* Description */}
        <textarea
          placeholder="Detailed Product Description"
          required
          rows="4"
          className="col-span-2 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm resize-none"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        {/* Image Upload */}
        <div className="p-4 border border-dashed border-gray-300 rounded-xl bg-gray-50/50">
          <label className="block mb-2 font-semibold text-gray-700 text-sm">Main Display Image</label>
          <input type="file" required onChange={handleImageUpload} className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 transition-all cursor-pointer" />
          {preview && <img src={preview} className="w-24 mt-4 rounded-lg shadow-sm border border-gray-200" alt="Preview"/>}
        </div>

        {/* Multiple Images */}
        <div className="p-4 border border-dashed border-gray-300 rounded-xl bg-gray-50/50">
          <label className="block mb-2 font-semibold text-gray-700 text-sm">Gallery Images (Multiple)</label>
          <input type="file" multiple onChange={handleMultiImages} className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 transition-all cursor-pointer" />
          <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
            {multiPreview.map((img, i) => (
              <img key={i} src={img} className="w-16 h-16 object-cover rounded-md shadow-sm border border-gray-200" alt="Gallery Preview" />
            ))}
          </div>
        </div>

        <div className="col-span-2 mt-4">
          <button type="submit" disabled={loading} className={`w-full bg-[#2874f0] hover:bg-blue-700 text-white font-bold py-3.5 rounded-lg shadow-sm transform active:scale-[0.99] transition-all flex justify-center items-center gap-2 ${loading ? 'opacity-70 cursor-wait' : ''}`}>
            {loading ? "⏳ Uploading Securely..." : "🚀 Publish Product"}
          </button>
        </div>
      </form>
    </div>
  );
}
